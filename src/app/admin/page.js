import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import LoginForm from "@/components/LoginForm";
export const dynamic = "force-dynamic";
export const metadata = { title: "Admin | Hunger Time", robots: "noindex" };
export default function AdminLogin() {
  if (isAdmin()) redirect("/admin/dashboard");
  return <LoginForm configured={Boolean(process.env.ADMIN_PASSWORD)} />;
}
