import { SITE } from "./config";
export const waLink = (text) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
export const orderLink = (item, o) => waLink(`Hi, I want to order ${item.name} (${o.label}) for Rs. ${o.price}`);
export const generalOrderLink = () => waLink("Hi Hunger Time, I would like to place an order.");
