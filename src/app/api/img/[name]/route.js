import { fetchImage, hasDb } from "@/lib/db";

export async function GET(_req, { params }) {
  const name = params.name;
  if (!hasDb || !/^[\w.-]+$/.test(name)) return new Response("Not found", { status: 404 });
  const r = await fetchImage(name);
  if (!r.ok) return new Response("Not found", { status: 404 });
  return new Response(r.body, {
    headers: {
      "Content-Type": r.headers.get("content-type") || "image/jpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
