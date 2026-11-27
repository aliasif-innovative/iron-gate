"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { PageHead, Table, Td } from "@/components/ui/layout";
import { useDb } from "@/lib/store";
import type { Database, SeoMeta } from "@/lib/types";
import { cn } from "@/lib/utils";

interface SeoRow { group: string; name: string; title: string; description: string; href: string }

function buildRows(db: Database): SeoRow[] {
  const rows: SeoRow[] = [];
  const add = (group: string, name: string, meta: Partial<SeoMeta> | undefined, href: string) =>
    rows.push({ group, name, title: meta?.title || "", description: meta?.description || "", href });

  ([["page", "Homepage (page)"], ["hero", "Hero"], ["intro", "Intro"], ["why", "Why choose"], ["services", "Services section"], ["testimonials", "Testimonials"], ["cta", "Call to action"], ["form", "Consultation form"]] as const)
    .forEach(([k, label]) => add("Homepage", label, db.home.meta?.[k], "/home"));
  add("Homepage", "Site assessment", db.home.assessment.meta?.page, "/assessment");
  ([["page", "About page"], ["who", "Who are we?"], ["mission", "Our mission"], ["vision", "Our vision"]] as const)
    .forEach(([k, label]) => add("About", label, db.about.meta?.[k], "/about"));
  add("Pages", "Site default", db.settings, "/settings");
  add("Pages", "Contact page", db.contactPage.meta?.page, "/settings");
  add("Pages", "Blog index", db.settings.meta?.blog, "/settings");
  ([["hero", "Hero slides"], ["group", "Our Group"], ["testimonials", "Testimonials"], ["faqs", "FAQs"], ["blog", "Blog"], ["services", "Services"]] as const)
    .forEach(([k, label]) => add("Sections", label, db.collMeta?.[k], `/${k}`));
  [...db.services].sort((a, b) => a.sort - b.sort)
    .forEach((s) => add(s.parent ? "Sub-services" : "Services", s.name, s.seo, `/services/${encodeURIComponent(s.id)}`));
  db.blog.forEach((b) => add("Blog posts", b.title, { title: b.metaTitle, description: b.metaDescription }, "/blog"));
  return rows;
}

const dash = <span className="text-ink-3">—</span>;

export default function SeoPage() {
  const rows = buildRows(useDb());
  const router = useRouter();
  const ready = rows.filter((r) => r.title && r.description).length;

  return (
    <>
      <PageHead title="SEO overview" sub={`${ready} of ${rows.length} pages and sections have a meta title and description. Click a row to edit it.`} />
      <Table head={["Group", "Page / section", "Meta title", "Meta description", "Status"]}>
        {rows.map((r, i) => {
          const ok = Boolean(r.title && r.description);
          return (
            <tr key={i} onClick={() => router.push(r.href)} className="group cursor-pointer">
              <Td className="text-ink-3">{r.group}</Td>
              <Td><Link href={r.href} onClick={(e) => e.stopPropagation()}>{r.name}</Link></Td>
              <Td>{r.title ? r.title.slice(0, 50) : dash}</Td>
              <Td>{r.description ? r.description.slice(0, 70) : dash}</Td>
              <Td>
                <span className={cn("inline-block rounded-md px-2.5 py-0.5 text-[13px]", ok ? "bg-[#25d366]/15 text-ok" : "bg-warn/14 text-warn")}>{ok ? "Ready" : "Missing"}</span>
              </Td>
            </tr>
          );
        })}
      </Table>
    </>
  );
}
