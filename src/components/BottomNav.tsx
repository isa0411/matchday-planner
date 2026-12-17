"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [["/home", "Главная"], ["/map", "Карта"], ["/trips", "Выезды"], ["/profile", "Профиль"]];

export default function BottomNav() {
  const path = usePathname();
  return (
    <nav className="nav">
      {tabs.map(([href, label]) => (
        <Link key={href} href={href} className={path.startsWith(href) ? "on" : ""}>{label}</Link>
      ))}
    </nav>
  );
}
