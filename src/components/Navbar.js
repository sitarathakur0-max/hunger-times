"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE } from "@/lib/config";
import { generalOrderLink } from "@/lib/whatsapp";

const LINKS = [["/", "Home"], ["/menu", "Menu"], ["/new", "New Arrivals"], ["/reserve", "Reserve a Table"], ["wa", "Order on WhatsApp"], ["tel", "Call Now"], ["/location", "Location"], ["/contact", "Contact"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="header">
      <div className="wrap bar">
        <Link href="/" className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo-mark.png" alt="" /> {SITE.name}
        </Link>
        <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
        <nav className={`nav ${open ? "open" : ""}`} onClick={() => setOpen(false)}>
          {LINKS.map(([h, l]) =>
            h === "tel" ? <a key={l} href={`tel:${SITE.phones[0]}`}>{l}</a>
            : h === "wa" ? <a key={l} href={generalOrderLink()} target="_blank" rel="noopener">{l}</a>
            : <Link key={l} href={h} className={path === h ? "act" : ""}>{l}</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
