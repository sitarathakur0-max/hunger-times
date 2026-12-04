"use client";
import { useState } from "react";
import { waLink } from "@/lib/whatsapp";

export default function ReservationForm() {
  const [f, setF] = useState({ name: "", phone: "", date: "", time: "", guests: 2 });
  const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const send = () => {
    if (!f.name || !f.date || !f.time) return setErr("Please fill in your name, date and time.");
    setErr("");
    window.open(waLink(`Table reservation\nName: ${f.name}\nPhone: ${f.phone}\nDate: ${f.date}\nTime: ${f.time}\nGuests: ${f.guests}`), "_blank");
  };
  return (
    <div className="box">
      <label htmlFor="n">Your name</label><input id="n" value={f.name} onChange={set("name")} autoComplete="name" />
      <label htmlFor="p">Phone number</label><input id="p" type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" />
      <div className="row">
        <div><label htmlFor="d">Date</label><input id="d" type="date" value={f.date} onChange={set("date")} /></div>
        <div><label htmlFor="t">Time</label><input id="t" type="time" value={f.time} onChange={set("time")} /></div>
      </div>
      <label htmlFor="g">Number of guests</label><input id="g" type="number" min="1" max="30" value={f.guests} onChange={set("guests")} />
      {err && <p className="err">{err}</p>}
      <button className="btn fill" style={{ width: "100%", marginTop: 18 }} onClick={send}>Send reservation on WhatsApp</button>
    </div>
  );
}
