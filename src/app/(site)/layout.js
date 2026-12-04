import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyButtons from "@/components/StickyButtons";
export default function SiteLayout({ children }) {
  return (
    <div className="site">
      <Navbar />
      <main>{children}</main>
      <Footer />
      <StickyButtons />
    </div>
  );
}
