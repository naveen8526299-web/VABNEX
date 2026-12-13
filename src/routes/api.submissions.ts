import { createFileRoute } from "@tanstack/react-router";
import { put } from "@vercel/blob";
import { careerSchema, contactSchema } from "@/lib/schemas";

async function backupToBlob(
  kind: "contact" | "career",
  id: string,
  record: unknown,
): Promise<boolean> {
  if (!process.env["BLOB_READ_WRITE_TOKEN"] && !process.env["BLOB_STORE_ID"]) {
    return false;
  }
  try {
    const datePrefix = new Date().toISOString().slice(0, 10);
    await put(`vabnex-backups/${kind}/${datePrefix}/${id}.json`, JSON.stringify(record, null, 2), {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: false,
    });
    return true;
  } catch (err) {
    console.error("[Blob backup error]", err);
    return false;
  }
}

async function saveToSupabase(
  kind: "contact" | "career",
  data: Record<string, unknown>,
): Promise<boolean> {
  if (!process.env["SUPABASE_URL"] || !process.env["SUPABASE_SERVICE_ROLE_KEY"]) {
    return false;
  }
  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const table = kind === "contact" ? "contact_messages" : "career_applications";
    const { error } = await supabaseAdmin.from(table).insert(data as never);
    if (error) {
      console.error("[Supabase admin insert error]", error);
      return false;
    }
    return true;
  } catch (err) {
    console.error("[Supabase admin error]", err);
    return false;
  }
}

export const Route = createFileRoute("/api/submissions")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ ok: false, error: "Invalid JSON payload" }, { status: 400 });
        }

        if (!body || typeof body !== "object") {
          return Response.json({ ok: false, error: "Invalid request body" }, { status: 400 });
        }

        const { kind, payload } = body as { kind?: unknown; payload?: unknown };
        if (kind !== "contact" && kind !== "career") {
          return Response.json(
            { ok: false, error: "Unsupported submission kind" },
            { status: 400 },
          );
        }

        const parsed =
          kind === "contact" ? contactSchema.safeParse(payload) : careerSchema.safeParse(payload);
        if (!parsed.success) {
          return Response.json(
            { ok: false, error: "Validation failed", issues: parsed.error.issues },
            { status: 400 },
          );
        }

        const id = crypto.randomUUID();
        const createdAt = new Date().toISOString();
        const normalized =
          kind === "contact"
            ? {
                ...parsed.data,
                organization: (parsed.data as { organization: string }).organization || null,
              }
            : {
                ...parsed.data,
                portfolio_url: (parsed.data as { portfolio_url: string }).portfolio_url || null,
                message: (parsed.data as { message: string }).message || null,
              };

        const [blobSaved, supabaseSaved] = await Promise.all([
          backupToBlob(kind, id, { id, kind, createdAt, data: normalized }),
          saveToSupabase(kind, normalized),
        ]);

        if (!blobSaved && !supabaseSaved) {
          return Response.json(
            { ok: false, error: "No submission storage backend is configured." },
            { status: 503 },
          );
        }

        return Response.json({
          ok: true,
          id,
          createdAt,
          stored: { blob: blobSaved, supabase: supabaseSaved },
        });
      },
    },
  },
});
