"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Inbox,
  ClipboardCheck,
  AlertTriangle,
  BookOpen,
  Library,
  Plug,
  BarChart3,
  Settings,
} from "lucide-react";

const nav = [
  { href: "/app", label: "Overview", icon: LayoutDashboard },
  { href: "/app/inbox", label: "Inbox", icon: Inbox },
  { href: "/app/review", label: "Review queue", icon: ClipboardCheck, badge: 3 },
  { href: "/app/escalations", label: "Escalations", icon: AlertTriangle, badge: 2 },
  { href: "/app/playbooks", label: "Playbooks", icon: BookOpen },
  { href: "/app/knowledge", label: "Knowledge", icon: Library },
  { href: "/app/integrations", label: "Integrations", icon: Plug },
  { href: "/app/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/app/settings", label: "Settings", icon: Settings },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-1 flex-col gap-1">
      {nav.map((item) => {
        const active =
          item.href === "/app"
            ? pathname === "/app"
            : pathname.startsWith(item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors duration-200 ${
              active
                ? "bg-lime font-medium text-forest-deep"
                : "text-paper/70 hover:bg-paper/10 hover:text-paper"
            }`}
          >
            <Icon size={17} strokeWidth={2} />
            <span className="flex-1">{item.label}</span>
            {item.badge && (
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  active ? "bg-forest text-lime" : "bg-lime text-forest-deep"
                }`}
              >
                {item.badge}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
