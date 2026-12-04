import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { hasDb } from "@/lib/db";
import AdminPanel from "@/components/AdminPanel";
export const dynamic = "force-dynamic";
export const metadata = { title: "Admin Dashboard | Hunger Time", robots: "noindex" };
export default function Dashboard() {
  if (!isAdmin()) redirect("/admin");
  return <AdminPanel hasDb={hasDb} />;
}
