"use client";

import Link from "next/link";
import { CollectionMeta } from "@/components/CollectionMeta";
import { ButtonLink } from "@/components/ui/Button";
import { listClass, listLinkClass, PageHead } from "@/components/ui/layout";
import { useDb } from "@/lib/store";
import type { Service } from "@/lib/types";
import { cn } from "@/lib/utils";

function ServiceRow({ service: s, sub }: { service: Service; sub?: boolean }) {
  return (
    <Link href={`/services/${encodeURIComponent(s.id)}`} className={cn(listLinkClass, sub && "bg-black/12 pl-12!")}>
      <span>
        <b className={cn(sub && "font-medium")}>{s.name}</b>
        <br />
        <span className="text-ink-3">{s.route}</span>
      </span>
      <span className="font-mono text-ink-3">{s.id}</span>
    </Link>
  );
}

export default function ServicesPage() {
  const services = [...useDb().services].sort((a, b) => a.sort - b.sort);
  const tops = services.filter((s) => !s.parent);

  return (
    <>
      <PageHead
        title="Services"
        sub={`${tops.length} service areas · ${services.length - tops.length} sub-pages`}
        action={<ButtonLink variant="primary" href="/services/new">+ New service</ButtonLink>}
      />
      <CollectionMeta id="services" label="Services" />
      <div className={listClass}>
        {/* flat list so that every row after the first gets a divider */}
        {tops.flatMap((t) => [
          <ServiceRow key={t.id} service={t} />,
          ...services.filter((c) => c.parent === t.id).map((c) => <ServiceRow key={c.id} service={c} sub />),
        ])}
      </div>
    </>
  );
}
