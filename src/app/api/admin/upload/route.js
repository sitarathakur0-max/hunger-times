import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { hasDb, uploadImage } from "@/lib/db";
export async function POST(req) {
  if (!isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasDb) return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  const file = (await req.formData()).get("file");
  if (!file || typeof file === "string") return NextResponse.json({ error: "No file" }, { status: 400 });
  if (file.size > 4 * 1024 * 1024) return NextResponse.json({ error: "Image 4MB se chhoti honi chahiye" }, { status: 400 });
  try { return NextResponse.json({ url: await uploadImage(file) }); } catch (e) { return NextResponse.json({ error: String(e.message || e) }, { status: 500 }); }
}
