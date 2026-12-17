import { redirect } from "next/navigation";
import { getUser } from "@/lib/session";
import BottomNav from "@/components/BottomNav";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  if (!(await getUser())) redirect("/login");
  return (<><div className="wrap">{children}</div><BottomNav /></>);
}
