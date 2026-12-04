import Link from "next/link";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import MenuCard from "@/components/MenuCard";
import { getItems } from "@/lib/db";
import { categoriesOf, imgSrc } from "@/lib/menu";
import { SITE } from "@/lib/config";

export const dynamic = "force-dynamic";
const words = ["Pizza", "Wings", "Fries", "Nuggets", "Free home delivery", "Open till 2 AM"];

export default async function Home() {
  const items = await getItems();
  const fresh = items.filter((i) => i.isNew && i.available !== false);
  const cats = categoriesOf(items);
  const strip = [...words, ...words].map((w, i) => <span key={i}>{w} <span style={{ marginLeft: 44 }}>✦</span></span>);
  return (
    <>
      <Hero />
      <div className="mq"><div>{strip}{strip}</div></div>

      {fresh.length > 0 && (
        <section className="section"><div className="wrap">
          <Reveal><h2 className="title">New arrivals</h2><p className="sub">Just added to the menu. Be the first to try them.</p></Reveal>
          <div className="grid">{fresh.map((m) => <MenuCard key={m.id} item={m} />)}</div>
        </div></section>
      )}

      <section className="section alt"><div className="wrap">
        <Reveal><h2 className="title">Explore the menu</h2><p className="sub">Pick a section to see every item and price.</p></Reveal>
        <div className="cats">
          {cats.map((c) => {
            const list = items.filter((i) => i.cat === c);
            const pic = list.find((i) => i.img)?.img;
            return (
              <Link key={c} className="cat" href={`/menu?cat=${encodeURIComponent(c)}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imgSrc(pic)} alt="" />
                <span><b>{c}</b><small>{list.length} items</small></span>
              </Link>
            );
          })}
        </div>
      </div></section>

      <section className="section"><div className="wrap two">
        <Reveal><h2 className="title">Visit or call us</h2><p className="sub">{SITE.address}. Open daily {SITE.timing}.</p></Reveal>
        <Reveal delay={0.1}><div className="cta"><Link className="btn fill" href="/reserve">Reserve a table</Link><Link className="btn line" href="/location">Get directions</Link></div></Reveal>
      </div></section>
    </>
  );
}
