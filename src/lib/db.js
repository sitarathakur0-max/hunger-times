import { MENU } from "./menu";

const URL = process.env.SUPABASE_URL;
const KEY = process.env.SUPABASE_SERVICE_KEY;
export const hasDb = Boolean(URL && KEY);
const H = { apikey: KEY, Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" };

const fromRow = (r) => ({ id: r.id, cat: r.cat, name: r.name, desc: r.descr, img: r.img, emoji: r.emoji, isNew: r.is_new, available: r.available, options: r.options });
const toRow = (i, sort = 0) => ({
  cat: i.cat, name: i.name, descr: i.desc || "", img: i.img || "", emoji: i.emoji || "",
  options: i.options || [], is_new: !!i.isNew, available: i.available !== false, sort,
});

const seed = () => MENU.map((m) => ({ ...m, available: true }));

// ✅ Naya Error Helper: Fetch ka error nikalne ka sahi tarika
async function handleError(r) {
  let msg = "Request failed";
  try {
    const errData = await r.json();
    msg = errData.message || errData.error_description || errData.hint || errData.details || JSON.stringify(errData);
  } catch {
    msg = await e.message ().catch(() => r.statusText || "Unknown error");
  }
  throw new Error(msg);
}

// Public site ke liye: DB na ho ya khali ho to default menu dikhata hai
export async function getItems() {
  if (!hasDb) return seed();
  try {
    const r = await fetch(`${URL}/rest/v1/items?select=*&order=sort.asc,created_at.asc`, { headers: H, cache: "no-store" });
    if (!r.ok) await handleError(r); // ✅ Fix kiya gaya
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
  if (!r.ok) await handleError(r); // ✅ Fix kiya gaya
  return (await r.json()).map(fromRow);
}

// ✅ Fix kiya gaya ok() function
async function ok(r) { 
  if (!r.ok) await handleError(r); 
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
  const ext = (file.name.split(".").pop() || "png").toLowerCase().replace(/[^a-z0-9]/g, "");
  const name = `${Date.now()}.${ext}`;
  await ok(fetch(`${URL}/storage/v1/object/menu/${name}`, {
    method: "POST",
    headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, "Content-Type": file.type || "image/png", "x-upsert": "true" },
    body: Buffer.from(await file.arrayBuffer()),
  }));
  return `${URL}/storage/v1/object/public/menu/${name}`;
}