"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDb } from "@/lib/store";
import { cn } from "@/lib/utils";

type NavItem = { heading: string } | { href: string; label: string; badge?: boolean };

const NAV: NavItem[] = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/inbox", label: "Inbox", badge: true },
  { heading: "Content" },
  { href: "/home", label: "Homepage" },
  { href: "/hero", label: "Hero slides" },
  { href: "/services", label: "Services" },
  { href: "/group", label: "Our Group" },
  { href: "/about", label: "About" },
  { href: "/assessment", label: "Site assessment" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/blog", label: "Blog" },
  { href: "/faqs", label: "FAQs" },
  { heading: "Config" },
  { href: "/seo", label: "SEO overview" },
  { href: "/settings", label: "Settings" },
  { href: "/audit", label: "Audit log" },
];

export function Sidebar({ open, onNavigate, onSignOut }: { open: boolean; onNavigate: () => void; onSignOut: () => void }) {
  const db = useDb();
  const section = `/${usePathname().split("/")[1]}`;
  const unread = db.enquiries.filter((x) => x.status === "new").length;

  return (
    <aside
      className={cn(
        "sticky top-0 flex h-screen flex-col overflow-auto border-r border-line bg-[linear-gradient(180deg,#0f0f2c,var(--color-night)_40%)] px-3.5 py-[22px]",
        "compact:fixed compact:inset-y-0 compact:left-0 compact:z-30 compact:w-[270px] compact:transition-[translate] compact:duration-200",
        open ? "compact:shadow-[0_0_0_100vmax_rgb(0_0_0/0.55)]" : "compact:-translate-x-full",
      )}
    >
      <div className="flex flex-col items-start gap-2.5 px-1.5 pb-[26px]">
        <span className="inline-flex items-center rounded-full border border-line bg-midnight px-[22px] py-[11px] transition-[border-color,translate] duration-300 ease-smooth hover:-translate-y-px hover:border-indigo">
          <img src="https://irongate-chi.vercel.app/assets/logo/irongate-logo-white.png" alt="Irongate" className="block h-[22px] w-auto" />
        </span>
        <small className="ml-2.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-3">
          <i className="inline-block size-[7px] animate-pulse-dot rounded-full bg-indigo-soft" />
          admin panel
        </small>
      </div>
      <nav>
        {NAV.map((item) =>
          "heading" in item ? (
            <h6 key={item.heading} className="mx-3 mb-2 mt-5 font-mono text-[11px] font-medium leading-[normal] uppercase tracking-[0.2em] text-ink-3">{item.heading}</h6>
          ) : (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={section === item.href ? "page" : undefined}
              className={cn(
                "mb-0.5 flex items-center justify-between rounded-xl border px-3.5 py-2.5 transition-[background-color,border-color,color,translate] duration-250 ease-smooth",
                section === item.href ? "border-indigo bg-indigo/28 text-indigo-soft" : "border-transparent text-ink-2 hover:translate-x-[3px] hover:bg-navy/45",
              )}
            >
              {item.label}
              {item.badge && <span className="grid h-6 min-w-6 place-items-center rounded-full bg-indigo-soft px-[7px] text-[12px] font-bold text-night">{unread}</span>}
            </Link>
          ),
        )}
      </nav>
      <div className="mt-auto border-t border-line px-3 pt-4">
        <code className="mb-2.5 block break-all font-mono text-[12px] leading-[normal] text-ink-3">{db.user.email}</code>
        <button type="button" onClick={onSignOut} className="text-ink-2 transition-[color,translate] duration-200 hover:translate-x-[3px] hover:text-white">Sign out</button>
      </div>
    </aside>
  );
}
