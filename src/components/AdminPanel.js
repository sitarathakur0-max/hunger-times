"use client";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { imgSrc } from "@/lib/menu";

const blank = { cat: "", name: "", desc: "", img: "", isNew: false, available: true, options: [{ label: "", price: "" }] };
const api = async (method, body, qs = "") => {
  const r = await fetch("/api/admin/items" + qs, { method, headers: { "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || "Request failed");
  return j;
};

export default function AdminPanel({ hasDb }) {
  const router = useRouter();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(hasDb);
  const [err, setErr] = useState("");
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [q, setQ] = useState("");

  const load = useCallback(async () => {
    if (!hasDb) return;
    try { setItems((await api("GET")).items); setErr(""); } catch (e) { setErr(e.message); }
    setLoading(false);
  }, [hasDb]);
  useEffect(() => { load(); }, [load]);

  const logout = async () => { await fetch("/api/admin/logout", { method: "POST" }); router.push("/admin"); };
  const patch = async (it, ch) => { try { await api("PUT", { ...it, ...ch }); load(); } catch (e) { setErr(e.message); } };
  const del = async (it) => { if (confirm(`Delete "${it.name}"?`)) { try { await api("DELETE", null, `?id=${it.id}`); load(); } catch (e) { setErr(e.message); } } };
  const seed = async () => { try { await api("POST", { seed: true }); load(); } catch (e) { setErr(e.message); } };

  const upload = async (file) => {
    if (!file) return;
    const fd = new FormData(); fd.append("file", file);
    const r = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const j = await r.json();
    if (r.ok) setForm((f) => ({ ...f, img: j.url })); else setErr(j.error);
  };
  const setOpt = (i, k, v) => setForm((f) => ({ ...f, options: f.options.map((o, n) => (n === i ? { ...o, [k]: v } : o)) }));

  const save = async (e) => {
    e.preventDefault();
    const options = form.options.filter((o) => o.label && o.price !== "").map((o) => ({ label: o.label, price: Number(o.price) }));
    if (!form.name || !form.cat || !options.length) return setErr("Name, section aur kam az kam ek price zaroori hai.");
    setSaving(true);
    try { await api(form.id ? "PUT" : "POST", { ...form, options }); setForm(null); setErr(""); load(); } catch (e2) { setErr(e2.message); }
    setSaving(false);
  };

  const cats = [...new Set(items.map((i) => i.cat))];
  const shown = items.filter((i) => (i.name + i.cat).toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="adm">
      <div className="top">
        <h1>Menu manager</h1>
        <div className="acts">
          {hasDb && <button className="btn fill sm" onClick={() => setForm({ ...blank, options: [{ label: "", price: "" }] })}>+ Add item</button>}
          <a className="btn line sm" href="/" target="_blank">View site</a>
          <button className="btn line sm" onClick={logout}>Logout</button>
        </div>
      </div>

      {!hasDb && (
        <div className="alert">
          <b>Database connect nahi hai.</b> Site abhi default menu dikha rahi hai. Items badalne ke liye Supabase set karein:
          <ol><li><code>supabase.sql</code> ko Supabase SQL Editor mein Run karein.</li>
          <li><code>.env.local</code> mein <code>SUPABASE_URL</code> aur <code>SUPABASE_SERVICE_KEY</code> bharein (README dekhein).</li>
          <li>Server restart karein, phir yahan wapas aayein.</li></ol>
        </div>
      )}
      {err && <p className="err">{err}</p>}
      {hasDb && !loading && items.length === 0 && (
        <div className="alert">Menu khali hai. <button className="btn fill sm" onClick={seed}>Import default menu</button> dabayein, ya naya item add karein.</div>
      )}
      {items.length > 0 && <input placeholder="Search item or section..." value={q} onChange={(e) => setQ(e.target.value)} style={{ marginBottom: 16 }} />}
      {loading && <p className="sub">Loading...</p>}

      {shown.map((it) => (
        <div className="arow" key={it.id}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgSrc(it.img)} alt="" />
          <div>
            <b>{it.name}</b> {it.isNew && <span style={{ color: "var(--gold)" }}>· NEW</span>} {!it.available && <span style={{ color: "#ff8a7a" }}>· Sold out</span>}
            <small>{it.cat} · {it.options.map((o) => `${o.label} Rs.${o.price}`).join(" | ")}</small>
          </div>
          <div className="acts">
            <button className="btn line sm" onClick={() => patch(it, { isNew: !it.isNew })}>{it.isNew ? "Remove NEW" : "Mark NEW"}</button>
            <button className="btn line sm" onClick={() => patch(it, { available: !it.available })}>{it.available ? "Sold out" : "Available"}</button>
            <button className="btn line sm" onClick={() => setForm({ ...it, options: it.options.map((o) => ({ ...o })) })}>Edit</button>
            <button className="btn red sm" onClick={() => del(it)}>Delete</button>
          </div>
        </div>
      ))}

      {form && (
        <div className="modal" onClick={(e) => e.target === e.currentTarget && setForm(null)}>
          <form className="box" onSubmit={save}>
            <h2 style={{ fontSize: 22, color: "var(--gold)" }}>{form.id ? "Edit item" : "Add item"}</h2>
            <label>Name</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <label>Section (e.g. Regular Pizza, Drinks)</label>
            <input list="cats" value={form.cat} onChange={(e) => setForm({ ...form, cat: e.target.value })} />
            <datalist id="cats">{cats.map((c) => <option key={c} value={c} />)}</datalist>
            <label>Description</label><textarea rows={2} value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} />
            <label>Photo</label>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgSrc(form.img)} alt="" style={{ width: 70, height: 70, objectFit: "contain", background: "#000", borderRadius: 8 }} />
              <input type="file" accept="image/*" onChange={(e) => upload(e.target.files[0])} />
            </div>
            <label>Sizes and prices (Rs.)</label>
            {form.options.map((o, i) => (
              <div className="orow" key={i}>
                <input placeholder="Size (e.g. Large)" value={o.label} onChange={(e) => setOpt(i, "label", e.target.value)} />
                <input type="number" placeholder="Price" value={o.price} onChange={(e) => setOpt(i, "price", e.target.value)} />
                <button type="button" className="btn red sm" onClick={() => setForm({ ...form, options: form.options.filter((_, n) => n !== i) })}>×</button>
              </div>
            ))}
            <button type="button" className="btn line sm" onClick={() => setForm({ ...form, options: [...form.options, { label: "", price: "" }] })}>+ Add size</button>
            <label className="chk"><input type="checkbox" checked={form.isNew} onChange={(e) => setForm({ ...form, isNew: e.target.checked })} /> Mark as NEW</label>
            <label className="chk"><input type="checkbox" checked={form.available} onChange={(e) => setForm({ ...form, available: e.target.checked })} /> Available</label>
            {err && <p className="err">{err}</p>}
            <div className="cta" style={{ marginTop: 18 }}>
              <button className="btn fill" disabled={saving}>{saving ? "Saving..." : "Save"}</button>
              <button type="button" className="btn line" onClick={() => setForm(null)}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
