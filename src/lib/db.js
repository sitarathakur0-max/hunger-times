import { MENU } from "./menu";

const URL = (process.env.SUPABASE_URL || "").trim().replace(/\/+$/, "");
const KEY = (process.env.SUPABASE_SERVICE_KEY || "").trim();
export const hasDb = Boolean(URL && KEY);
const H = { apikey: KEY, Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" };

const fromRow = (r) => ({ id: r.id, cat: r.cat, name: r.name, desc: r.descr, img: r.img, emoji: r.emoji, isNew: r.is_new, available: r.available, options: r.options || [], sort: r.sort || 0 });
const toRow = (i, sort = 0) => ({
  cat: i.cat, name: i.name, descr: i.desc || "", img: i.img || "", emoji: i.emoji || "",
  options: i.options || [], is_new: !!i.isNew, available: i.available !== false, sort,
});

const seed = () => MENU.map((m) => ({ ...m, available: true }));

// Public site ke liye: DB na ho ya khali ho to default menu dikhata hai
export async function getItems() {
  if (!hasDb) return seed();
  try {
    const r = await fetch(`${URL}/rest/v1/items?select=*&order=sort.asc,created_at.asc`, { headers: H, cache: "no-store" });
    if (!r.ok) throw new Error(await r.text());
    const rows = await r.json();
    return rows.length ? rows.map(fromRow) : seed();
  } catch (e) {
    console.error("getItems failed", e);
    return seed();
  }
}

// Admin ke liye: sirf asli database rows
export async function getDbItems() {
  const r = await fetch(`${URL}/rest/v1/items?select=*&order=sort.asc,created_at.asc`, { headers: H, cache: "no-store" });
  if (!r.ok) throw new Error(await r.text());
  return (await r.json()).map(fromRow);
}

async function ok(p) {
  const r = await p;
  if (!r.ok) throw new Error(await r.text());
  return r;
}

export const createItem = (i) =>
  ok(fetch(`${URL}/rest/v1/items`, { method: "POST", headers: { ...H, Prefer: "return=minimal" }, body: JSON.stringify(toRow(i, Date.now() % 1000000)) }));
export const updateItem = (id, i) =>
  ok(fetch(`${URL}/rest/v1/items?id=eq.${encodeURIComponent(id)}`, { method: "PATCH", headers: H, body: JSON.stringify(toRow(i, i.sort || 0)) }));
export const deleteItem = (id) =>
  ok(fetch(`${URL}/rest/v1/items?id=eq.${encodeURIComponent(id)}`, { method: "DELETE", headers: H }));
export const seedItems = () =>
  ok(fetch(`${URL}/rest/v1/items`, { method: "POST", headers: { ...H, Prefer: "return=minimal" }, body: JSON.stringify(MENU.map((m, n) => toRow(m, n))) }));

export async function uploadImage(file) {
  const ext = ((file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "")) || "jpg";
  const name = `${Date.now()}.${ext}`;
  const body = Buffer.from(await file.arrayBuffer());
  const send = () =>
    fetch(`${URL}/storage/v1/object/menu/${name}`, {
      method: "POST",
      headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, "Content-Type": file.type || "image/jpeg", "x-upsert": "true" },
      body,
    });
  let r = await send();
  if (!r.ok) {
    const t = await r.text();
    if (!/bucket not found/i.test(t) && r.status !== 404) throw new Error(t);
    // bucket nahi bana tha to khud bana dete hain, phir dobara upload
    await fetch(`${URL}/storage/v1/bucket`, { method: "POST", headers: H, body: JSON.stringify({ id: "menu", name: "menu", public: true }) });
    r = await send();
    if (!r.ok) throw new Error(await r.text());
  }
  // Photo hamari apni site ke raste se dikhegi, is liye bucket public ho ya na ho, chalegi
  return `/api/img/${name}`;
}

export const fetchImage = (name) =>
  fetch(`${URL}/storage/v1/object/menu/${encodeURIComponent(name)}`, { headers: { apikey: KEY, Authorization: `Bearer ${KEY}` } });
