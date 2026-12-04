import "./globals.css";
import { Alfa_Slab_One, DM_Sans } from "next/font/google";

const head = Alfa_Slab_One({ subsets: ["latin"], weight: "400", variable: "--font-head" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: "Hunger Time | Pizza, Wings & Fries in Sialkot",
  description: "Order pizza, wings and fries from Hunger Time, Kaporowali, Sialkot. Open 12 PM to 2 AM.",
};
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#050505" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
