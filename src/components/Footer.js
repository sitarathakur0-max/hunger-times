import { SITE } from "@/lib/config";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo.png" alt="Hunger Time" /><br />
        {SITE.address}<br />Open daily {SITE.timing}<br />
        © {new Date().getFullYear()} {SITE.name}
      </div>
    </footer>
  );
}
