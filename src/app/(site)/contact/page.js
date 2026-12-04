import { SITE } from "@/lib/config";
import { generalOrderLink } from "@/lib/whatsapp";
export const metadata = { title: "Contact | Hunger Time" };
export default function ContactPage() {
  return (
    <section className="section pagehead"><div className="wrap two">
      <div>
        <h2 className="title">Contact us</h2>
        <p className="sub">Call, message or walk in. We are open late.</p>
        <div className="cta">
          <a className="btn fill" href={`tel:${SITE.phones[0]}`}>Call now</a>
          <a className="btn line" href={generalOrderLink()} target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </div>
      <div className="box info">
        <p><b>Phone</b>{SITE.phones.map((p) => <span key={p}><a href={`tel:${p}`}>{p}</a><br /></span>)}</p>
        <p><b>WhatsApp</b><a href={generalOrderLink()} target="_blank" rel="noopener">{SITE.phones[0]}</a></p>
        <p><b>Address</b>{SITE.address}</p>
        <p><b>Timings</b>Every day, {SITE.timing}</p>
      </div>
    </div></section>
  );
}
