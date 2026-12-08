// Default menu. Database (Supabase) na ho to site isi se chalti hai.
// Admin panel ka "Import default menu" button isay database mein daal deta hai.
const two = (a, b) => [{ label: "5 pcs", price: a }, { label: "10 pcs", price: b }];
const one = (label, p) => [{ label, price: p }];
const sizes = [
  { label: '8" Pan', price: 640 }, { label: '10" Small', price: 1050 }, { label: '12" Medium', price: 1350 },
  { label: '14" Large', price: 1690 }, { label: '16" XL', price: 2100 },
];
const pz = (id, name, desc, img, isNew) => ({ id, cat: "Regular Pizza", name, desc, img, isNew, options: sizes });

export const CATEGORY_ORDER = ["Regular Pizza", "Special Wings", "Wings & Nuggets", "Special Fries", "Regular Fries", "Extra Dips", "Drinks"];

export const MENU = [
  pz("p1", "Chicken Tikka", "chicken, cheese, capsicum, onion, jalapeno", "pizza-tikka.png"),
  pz("p2", "Chicken Fajita", "chicken, cheese, capsicum, onion, jalapeno, tomato", "pizza-fajita.png"),
  pz("p3", "Mexican Pizza", "chicken, cheese, capsicum, onion, jalapeno, tomato, black olive", "pizza-mexican.png"),
  pz("p4", "BBQ Pizza", "chicken, cheese, capsicum, onion, jalapeno", "pizza-bbq.png"),
  pz("p5", "Smoke Wheel", "chicken, cheese, black olive, onion, topped with BBQ sauce", "pizza-smoke.png", true),
  pz("p6", "Hot & Spicy", "chicken, cheese, tomato, onion, jalapeno", "pizza-hotspicy.png"),
  pz("p7", "Chicken Achari", "chicken, cheese, capsicum, achar", "pizza-achari.png"),
  pz("p8", "Cheese Pizza", "cheese, capsicum, onion, tomato", "pizza-cheese.png"),
  pz("p9", "Vegetable Pizza", "capsicum, onion, tomato, cheese", "pizza-veg.png"),

  { id: "w1", cat: "Special Wings", name: "BBQ Wings", desc: "Smoky and sticky", img: "bbq-wings.png", options: two(400, 750) },
  { id: "w2", cat: "Special Wings", name: "Honey Wings", desc: "Sweet honey glaze", img: "honey-wings.png", options: two(400, 750) },
  { id: "w3", cat: "Special Wings", name: "Fiery Wings", desc: "For heat lovers", img: "fiery-wings.png", options: two(400, 750) },

  { id: "n1", cat: "Wings & Nuggets", name: "Hot Wings", desc: "Crispy and hot", img: "hot-wings.png", options: two(350, 650) },
  { id: "n2", cat: "Wings & Nuggets", name: "Bake Wings", desc: "Oven baked, served with dip", img: "bake-wings.png", options: two(400, 750) },
  { id: "n3", cat: "Wings & Nuggets", name: "Nuggets", desc: "Golden chicken nuggets", img: "nuggets.png", options: two(300, 550) },
  { id: "n4", cat: "Wings & Nuggets", name: "Chicken Strips", desc: "Crunchy and juicy", img: "strips.png", options: one("5 pcs", 400) },

  { id: "s1", cat: "Special Fries", name: "Loaded Fries", desc: "Topped with sauce and cheese", img: "loaded-fries.png", options: one("Plate", 490) },
  { id: "s2", cat: "Special Fries", name: "Hunger Fries", desc: "Our signature plate", img: "hunger-fries.png", isNew: true, options: one("Plate", 550) },
  { id: "s3", cat: "Special Fries", name: "Chicago Fries", desc: "Loaded the Chicago way", img: "chicago-fries.png", isNew: true, options: one("Plate", 550) },

  { id: "r1", cat: "Regular Fries", name: "Regular Fries", desc: "Salted and crispy", img: "small-fries.png", options: [{ label: "Small", price: 150 }, { label: "Large", price: 200 }, { label: "Family", price: 350 }] },
  { id: "r2", cat: "Regular Fries", name: "Masala Fries", desc: "Tossed in masala", img: "masala-fries.png", options: one("Plate", 200) },
  { id: "r3", cat: "Regular Fries", name: "Creamy BBQ Fries", desc: "Creamy BBQ drizzle", img: "family-fries.png", options: one("Plate", 350) },
  { id: "r4", cat: "Regular Fries", name: "Creamy Spicy Fries", desc: "Creamy spicy drizzle", img: "creamy-fries.png", options: one("Plate", 350) },

  ...["Garlic", "BBQ", "Ranch", "Chipotle", "Hunger"].map((s, i) => ({ id: "d" + i, cat: "Extra Dips", name: `${s} Sauce`, desc: "Extra dip", img: "", options: one("1 dip", 70) })),

  { id: "k1", cat: "Drinks", name: "Soft Drink", desc: "Served chilled", img: "cola.png", options: [{ label: "Regular", price: 80 }, { label: "1 Litre", price: 190 }, { label: "1.5 Litre", price: 230 }] },
  { id: "k2", cat: "Drinks", name: "1.5 Litre Coke", desc: "Served chilled", img: "cola.png", options: one("1.5 Litre", 250) },
  { id: "k3", cat: "Drinks", name: "Mineral Water", desc: "Small or large bottle", img: "water.png", options: [{ label: "Small", price: 70 }, { label: "Large", price: 170 }] },
];

export const imgSrc = (i) => {
  if (!i) return "/images/logo-mark.png";
  const m = i.match(/\/storage\/v1\/object\/public\/menu\/([^/?#]+)$/); // purane Supabase links bhi chal jayen
  if (m) return `/api/img/${m[1]}`;
  return i.startsWith("http") || i.startsWith("/") ? i : `/images/${i}`;
};

export function categoriesOf(items) {
  const set = [...new Set(items.map((i) => i.cat))];
  const rank = (c) => (CATEGORY_ORDER.includes(c) ? CATEGORY_ORDER.indexOf(c) : 99);
  return set.sort((a, b) => rank(a) - rank(b));
}
