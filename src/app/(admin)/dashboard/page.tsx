"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cardClass, Grid2, liftClass, listClass, listLinkClass, listRowClass, PageHead } from "@/components/ui/layout";
import { useDb } from "@/lib/store";
import { cn, formatDate } from "@/lib/utils";

const MODULES = [
  ["/home", "Homepage", "Hero copy, intro, why-choose, CTA"],
  ["/services", "Services", "6 service areas and 30 sub-pages"],
  ["/hero", "Hero slides", "Homepage carousel"],
  ["/blog", "Blog", "Articles and posts"],
  ["/group", "Our Group", "LEXNIS group companies"],
  ["/settings", "Settings", "SEO, contact, socials"],
] as const;

function CountUp({ to }: { to: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const instant = matchMedia("(prefers-reduced-motion: reduce)").matches || !to;
    const start = performance.now();
    let frame = requestAnimationFrame(function step(t) {
      const p = instant ? 1 : Math.min(1, Math.max(0, t - start) / 900);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [to]);
  return <>{n}</>;
}

const sectionTitle = "mb-3 mt-9 text-base font-semibold";

export default function DashboardPage() {
  const db = useDb();
  const [now] = useState(() => Date.now());
  const dayStart = new Date(now).setHours(0, 0, 0, 0);
  const E = db.enquiries;
  const stats = [
    { label: "Unread", value: E.filter((x) => x.status === "new").length },
    { label: "Today", value: E.filter((x) => x.createdAt >= dayStart).length },
    { label: "Last 7 days", value: E.filter((x) => x.createdAt >= now - 7 * 864e5).length },
    { label: "Emails failed", value: E.filter((x) => x.emailStatus === "failed").length, alert: true },
  ];
  const latest = [...E].sort((a, b) => b.createdAt - a.createdAt).slice(0, 5);

  return (
    <>
      <PageHead title="Dashboard" sub={`Signed in as ${db.user.email}`} />
      <Grid2 className="stagger">
        {stats.map((s) => (
          <div key={s.label} className={cn(cardClass, liftClass, "px-[30px] py-[26px]")}>
            <span className="text-ink-2">{s.label}</span>
            <b className={cn("mt-1 block text-[46px] font-bold leading-[1.1] tracking-[-0.01em]", s.alert && s.value > 0 && "text-err")}>
              <CountUp to={s.value} />
            </b>
          </div>
        ))}
      </Grid2>
      <h3 className={sectionTitle}>Content modules</h3>
      <Grid2 className="stagger">
        {MODULES.map(([href, title, sub]) => (
          <Link key={href} href={href} className={cn(cardClass, liftClass, "group relative block px-[26px] py-[22px] hover:bg-deep")}>
            <b className="mb-0.5 block text-[17px]">{title}</b>
            <small className="text-[13px] text-ink-3">{sub}</small>
            <span aria-hidden className="absolute right-6 top-1/2 -translate-x-2 -translate-y-1/2 text-indigo-soft opacity-0 transition-[opacity,translate] duration-300 ease-smooth group-hover:translate-x-0 group-hover:opacity-100">→</span>
          </Link>
        ))}
      </Grid2>
      <h3 className={sectionTitle}>Latest enquiries</h3>
      <div className={listClass}>
        {latest.map((x) => (
          <Link key={x.id} href={`/inbox/${x.id}`} className={listLinkClass}>
            <span>
              <b>{x.name}</b> <span className="text-ink-3">· {x.type === "service" ? "Service request" : "Contact"}</span>
            </span>
            <span className="text-ink-3">{formatDate(x.createdAt)}</span>
          </Link>
        ))}
        {!latest.length && <div className={cn(listRowClass, "text-ink-3")}>No enquiries yet.</div>}
      </div>
    </>
  );
}
