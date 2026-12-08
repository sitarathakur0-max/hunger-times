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
  const [uploading, setUploading] = useState(false);
  const [formErr, setFormErr] = useState("");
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

  // Photo ko browser mein chhota kar dete hain (jaldi upload, site fast)
  const shrink = (file) => new Promise((resolve) => {
    if (!file.type.startsWith("image/")) return resolve(file);
    const img = new Image();
    const u = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, 900 / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(u);
      c.toBlob((b) => resolve(b ? new File([b], b.type === "image/png" ? "photo.png" : "photo.webp", { type: b.type }) : file), "image/webp", 0.85);
    };
    img.onerror = () => resolve(file);
    img.src = u;
  });
  const upload = async (file) => {
    if (!file) return;
    setUploading(true); setFormErr("");
    try {
      const fd = new FormData(); fd.append("file", await shrink(file));
      const r = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const j = await r.json().catch(() => ({}));
      if (r.ok) setForm((f) => ({ ...f, img: j.url })); else setFormErr(j.error || "Upload failed");
    } catch { setFormErr("Upload failed"); }
    setUploading(false);
  };
  const setOpt = (i, k, v) => setForm((f) => ({ ...f, options: f.options.map((o, n) => (n === i ? { ...o, [k]: v } : o)) }));

  const save = async (e) => {
    e.preventDefault();
    const options = form.options.filter((o) => o.label && o.price !== "").map((o) => ({ label: o.label, price: Number(o.price) }));
    if (!form.name || !form.cat || !options.length) return setFormErr("Name, section aur kam az kam ek price zaroori hai.");
    setSaving(true);
    try { await api(form.id ? "PUT" : "POST", { ...form, options }); setForm(null); setFormErr(""); setErr(""); load(); } catch (e2) { setFormErr(e2.message); }
    setSaving(false);
  };

  const openForm = (it) => { setFormErr(""); setForm(it ? { ...blank, ...it, desc: it.desc ?? "", img: it.img ?? "", options: (it.options || []).map((o) => ({ ...o })) } : { ...blank, options: [{ label: "", price: "" }] }); };
  const cats = [...new Set(items.map((i) => i.cat))];
  const shown = items.filter((i) => (i.name + i.cat).toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="adm">
      <div className="top">
        <h1>Menu manager</h1>
        <div className="acts">
          {hasDb && <button className="btn fill sm" onClick={() => openForm(null)}>+ Add item</button>}
          <a className="btn line sm" href="/" target="_blank">View site</a>
          <button className="btn line sm" onClick={logout}>Logout</button>
        </div>
      </div>

      {err && <p className="err">{err}</p>}
      {hasDb && !loading && items.length === 0 && (
        <div className="alert">Menu khali hai. <button className="btn fill sm" onClick={seed}>Import default menu</button> dabayein, ya naya item add karein.</div>
      )}
      {items.length > 0 && <input placeholder="Search item or section..." value={q} onChange={(e) => setQ(e.target.value)} style={{ marginBottom: 16 }} />}
      {loading && <p className="sub">Loading...</p>}

      {shown.map((it) => (
        <div className="arow" key={it.id}>
          <img src={imgSrc(it.img)} alt="" />
          <div>
            <b>{it.name}</b> {it.isNew && <span style={{ color: "var(--gold)" }}>· NEW</span>} {!it.available && <span style={{ color: "#ff8a7a" }}>· Sold out</span>}
            <small>{it.cat} · {(it.options || []).map((o) => `${o.label} Rs.${o.price}`).join(" | ")}</small>
          </div>
          <div className="acts">
            <button className="btn line sm" onClick={() => patch(it, { isNew: !it.isNew })}>{it.isNew ? "Remove NEW" : "Mark NEW"}</button>
            <button className="btn line sm" onClick={() => patch(it, { available: !it.available })}>{it.available ? "Sold out" : "Available"}</button>
            <button className="btn line sm" onClick={() => openForm(it)}>Edit</button>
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
              <img src={imgSrc(form.img)} alt="" style={{ width: 70, height: 70, objectFit: "contain", background: "#000", borderRadius: 8 }} />
              <input type="file" accept="image/*" onChange={(e) => upload(e.target.files[0])} />
              {uploading && <span className="hint">Uploading...</span>}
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
            {formErr && <p className="err">{formErr}</p>}
            <div className="cta" style={{ marginTop: 18 }}>
              <button className="btn fill" disabled={saving || uploading}>{saving ? "Saving..." : "Save"}</button>
              <button type="button" className="btn line" onClick={() => setForm(null)}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
