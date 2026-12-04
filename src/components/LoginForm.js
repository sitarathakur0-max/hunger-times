"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginForm({ configured }) {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const router = useRouter();
  const go = async (e) => {
    e.preventDefault();
    const r = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password: pw }) });
    if (r.ok) router.push("/admin/dashboard"); else setErr("Wrong password");
  };
  return (
    <div style={{ minHeight: "100svh", display: "grid", placeItems: "center", padding: 20 }}>
      <form className="box" style={{ width: "min(380px,100%)", textAlign: "center" }} onSubmit={go}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo.png" alt="Hunger Time" style={{ height: 110 }} />
        <h2 style={{ fontSize: 24, color: "var(--gold)", margin: "10px 0" }}>Admin login</h2>
        {!configured && <p className="err">ADMIN_PASSWORD set nahi hai. .env.local file dekhein.</p>}
        <input type="password" placeholder="Password" value={pw} onChange={(e) => setPw(e.target.value)} autoFocus />
        {err && <p className="err">{err}</p>}
        <button className="btn fill" style={{ width: "100%", marginTop: 16 }}>Login</button>
      </form>
    </div>
  );
}
