import { SITE } from "@/lib/config";
export const metadata = { title: "Location | Hunger Time" };
export default function LocationPage() {
  return (
    <section className="section pagehead"><div className="wrap">
      <h2 className="title">Find us</h2>
      <p className="sub">{SITE.address}</p>
      <div className="mapbox"><iframe title="Hunger Time location" src={SITE.mapsEmbed} loading="lazy" /></div>
      <div className="cta" style={{ marginTop: 24 }}><a className="btn fill" href={SITE.mapsLink} target="_blank" rel="noopener">Get directions</a></div>
    </div></section>
  );
}
