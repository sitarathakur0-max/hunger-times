"use client";
import { useState } from "react";
import { categoriesOf } from "@/lib/menu";
import MenuCard from "./MenuCard";

export default function MenuExplorer({ items, initial }) {
  const cats = categoriesOf(items);
  const [cat, setCat] = useState(cats.includes(initial) ? initial : cats[0]);
  return (
    <>
      <div className="tabs">
        {cats.map((c) => <button key={c} className={`tab ${c === cat ? "on" : ""}`} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <div className="grid">{items.filter((m) => m.cat === cat).map((m) => <MenuCard key={m.id} item={m} />)}</div>
    </>
  );
}
