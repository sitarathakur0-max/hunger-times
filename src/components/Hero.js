"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { SITE } from "@/lib/config";
import { generalOrderLink } from "@/lib/whatsapp";

const up = (d) => ({ initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d } });
const sparks = Array.from({ length: 12 }, (_, i) => ({ l: (i * 37) % 100, d: (i * 0.9) % 7, s: 5 + (i % 5) }));

export default function Hero() {
  return (
    <section className="hero">
      {sparks.map((s, i) => <span key={i} className="sp" style={{ left: `${s.l}%`, bottom: -10, animationDelay: `${s.d}s`, animationDuration: `${s.s}s` }} />)}
      <div className="wrap">
        <div>
          <motion.div className="kick" {...up(0.05)}>Kaporowali, Sialkot</motion.div>
          <motion.h1 {...up(0.15)}>Refill your <em>tummy.</em></motion.h1>
          <motion.p {...up(0.35)}>{SITE.tagline}</motion.p>
          <motion.div className="cta" {...up(0.5)}>
            <Link className="btn fill" href="/menu">View menu</Link>
            <a className="btn line" href={generalOrderLink()} target="_blank" rel="noopener">Order on WhatsApp</a>
          </motion.div>
          <motion.div className="hours" {...up(0.65)}>Open daily <b>{SITE.timing}</b> · Free home delivery</motion.div>
        </div>
        <motion.div className="collage" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.2 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="pz" src="/images/pizza-tikka.png" alt="Chicken tikka pizza" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <motion.img className="f a" src="/images/bbq-wings.png" alt="" animate={{ y: [0, -12, 0] }} transition={{ repeat: Infinity, duration: 4 }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <motion.img className="f b" src="/images/small-fries.png" alt="" animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 5 }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <motion.img className="f c" src="/images/cola.png" alt="" style={{ width: "14%" }} animate={{ y: [0, -9, 0] }} transition={{ repeat: Infinity, duration: 4.5 }} />
        </motion.div>
      </div>
    </section>
  );
}
