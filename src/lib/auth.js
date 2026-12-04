import crypto from "crypto";
import { cookies } from "next/headers";

export const COOKIE = "ht_admin";
const token = () => crypto.createHmac("sha256", process.env.ADMIN_SECRET || "change-me").update("hunger-time-admin").digest("hex");
export const makeToken = token;
export const isAdmin = () => {
  if (!process.env.ADMIN_PASSWORD) return false;
  return cookies().get(COOKIE)?.value === token();
};
export function checkPassword(p) {
  const a = Buffer.from(String(p || "")), b = Buffer.from(process.env.ADMIN_PASSWORD || "");
  return b.length > 0 && a.length === b.length && crypto.timingSafeEqual(a, b);
}
