export function pageHead(title: string, description: string, path: string, image?: string) {
  const full = `${title} — VABNEX Innovations`;
  const meta = [
    { title: full },
    { name: "description", content: description },
    { property: "og:title", content: full },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: path },
    { name: "twitter:card", content: "summary_large_image" },
    ...(image && image.startsWith("https://")
      ? [
          { property: "og:image", content: image },
          { name: "twitter:image", content: image },
        ]
      : []),
  ];
  return { meta, links: [{ rel: "canonical", href: path }] };
}
