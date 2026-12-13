import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/health")({
  server: {
    handlers: {
      GET: () => {
        const blobConfigured = Boolean(
          process.env["BLOB_READ_WRITE_TOKEN"] || process.env["BLOB_STORE_ID"],
        );
        const supabaseConfigured = Boolean(
          process.env["SUPABASE_URL"] && process.env["SUPABASE_SERVICE_ROLE_KEY"],
        );
        return Response.json({
          ok: true,
          service: "vabnex-web",
          storage: {
            blob: blobConfigured,
            supabase: supabaseConfigured,
          },
          timestamp: new Date().toISOString(),
        });
      },
    },
  },
});
