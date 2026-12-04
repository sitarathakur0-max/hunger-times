import { imgSrc } from "@/lib/menu";
import { orderLink } from "@/lib/whatsapp";

export default function MenuCard({ item }) {
  const out = item.available === false;
  const opts = item.options || [];
  return (
    <div className="card">
      {item.isNew && <span className="tag">NEW</span>}
      {out && <span className="tag out">Sold out</span>}
      <div className="ph">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imgSrc(item.img)} alt={item.name} loading="lazy" className={item.img ? "" : "ph0"} />
      </div>
      <div className="cbody">
        <h3>{item.name}</h3>
        <small>{item.desc}</small>
        <div className="chips">
          {opts.map((o) => (
            <a key={o.label} className={`chip ${out ? "off" : ""}`} href={orderLink(item, o)} target="_blank" rel="noopener">
              {o.label} <b>Rs. {o.price}</b>
            </a>
          ))}
        </div>
        {!out && <span className="hint">Tap a size to order on WhatsApp</span>}
      </div>
    </div>
  );
}
