import MenuExplorer from "@/components/MenuExplorer";
import { getItems } from "@/lib/db";
export const dynamic = "force-dynamic";
export const metadata = { title: "Menu | Hunger Time" };
export default async function MenuPage({ searchParams }) {
  const items = await getItems();
  return (
    <section className="section pagehead"><div className="wrap">
      <h2 className="title">Our menu</h2>
      <p className="sub">Choose a section, tap a size, and your order message is ready on WhatsApp.</p>
      <MenuExplorer items={items} initial={searchParams?.cat} />
    </div></section>
  );
}
