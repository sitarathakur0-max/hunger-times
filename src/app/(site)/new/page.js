import MenuCard from "@/components/MenuCard";
import { getItems } from "@/lib/db";
export const dynamic = "force-dynamic";
export const metadata = { title: "New Arrivals | Hunger Time" };
export default async function NewPage() {
  const fresh = (await getItems()).filter((i) => i.isNew && i.available !== false);
  return (
    <section className="section pagehead"><div className="wrap">
      <h2 className="title">New arrivals</h2>
      <p className="sub">Fresh additions to the menu.</p>
      {fresh.length ? <div className="grid">{fresh.map((m) => <MenuCard key={m.id} item={m} />)}</div> : <p className="sub">New items are coming soon.</p>}
    </div></section>
  );
}
