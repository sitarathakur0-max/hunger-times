import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { hasDb, getDbItems, createItem, updateItem, deleteItem, seedItems } from "@/lib/db";

export const dynamic = "force-dynamic";
const err = (m, s) => NextResponse.json({ error: m }, { status: s });
const guard = () => (!isAdmin() ? err("Unauthorized", 401) : !hasDb ? err("Database not configured", 503) : null);
const run = async (fn) => { try { await fn(); return NextResponse.json({ ok: true }); } catch (e) { console.error("[admin items]", e); return err(String(e.message || e), 500); } };

export async function GET() {
  const g = guard(); if (g) return g;
  try { return NextResponse.json({ items: await getDbItems() }); } catch (e) { console.error("[admin items GET]", e); return err(String(e.message || e), 500); }
}
export async function POST(req) {
  const g = guard(); if (g) return g;
  const b = await req.json();
  return run(() => (b.seed ? seedItems() : createItem(b)));
}
export async function PUT(req) {
  const g = guard(); if (g) return g;
  const b = await req.json();
  return run(() => updateItem(b.id, b));
}
export async function DELETE(req) {
  const g = guard(); if (g) return g;
  const id = new URL(req.url).searchParams.get("id");
  return run(() => deleteItem(id));
}