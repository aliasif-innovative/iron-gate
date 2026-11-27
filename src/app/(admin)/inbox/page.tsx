"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/form";
import { PageHead, Pill, Table, Td } from "@/components/ui/layout";
import { exportCsv, STATUS } from "@/lib/enquiries";
import { useDb } from "@/lib/store";
import { cn, formatDate } from "@/lib/utils";

/* remembered while navigating between the list and an enquiry */
let savedFilters = { type: "all", status: "any", q: "" };

export default function InboxPage() {
  const db = useDb();
  const router = useRouter();
  const [filters, setFilters] = useState(savedFilters);
  const [query, setQuery] = useState(filters.q);
  const apply = (patch: Partial<typeof filters>) => {
    savedFilters = { ...filters, ...patch };
    setFilters(savedFilters);
  };

  const rows = [...db.enquiries]
    .sort((a, b) => b.createdAt - a.createdAt)
    .filter((x) => filters.type === "all" || x.type === filters.type)
    .filter((x) => filters.status === "any" || x.status === filters.status)
    .filter((x) => !filters.q || [x.name, x.email, x.phone, x.message, x.service].join(" ").toLowerCase().includes(filters.q.toLowerCase()));

  const chip = (group: "type" | "status", value: string, label: string) => (
    <button
      key={value}
      type="button"
      aria-pressed={filters[group] === value}
      onClick={() => apply({ [group]: value })}
      className={cn(
        "rounded-full px-4 py-2 transition-[background-color,color,translate] duration-250 ease-smooth hover:-translate-y-px",
        filters[group] === value ? "bg-porcelain font-semibold text-night" : "text-ink-2 hover:bg-midnight",
      )}
    >
      {label}
    </button>
  );

  return (
    <>
      <PageHead title="Inbox" sub={`${db.enquiries.length} enquiries`} action={<Button onClick={() => exportCsv(db.enquiries)}>Export CSV</Button>} />
      <div className="mb-3.5 flex flex-wrap items-center gap-2">
        {chip("type", "all", "All")}
        {chip("type", "contact", "Contact")}
        {chip("type", "service", "Service request")}
        <span className="mx-1.5 h-[22px] w-px bg-line" />
        {chip("status", "any", "Any status")}
        {Object.entries(STATUS).map(([k, v]) => chip("status", k, v))}
      </div>
      <form
        className="mb-5 flex gap-2.5"
        onSubmit={(e) => {
          e.preventDefault();
          apply({ q: query });
        }}
      >
        <Input type="search" placeholder="Search name, email, phone or message" aria-label="Search enquiries" value={query} onChange={(e) => setQuery(e.target.value)} />
        <Button type="submit" variant="white">Search</Button>
      </form>
      <Table head={["Received", "Type", "From", "Message / service", "Status", "Email"]}>
        {rows.map((x) => (
          <tr key={x.id} onClick={() => router.push(`/inbox/${x.id}`)} className={cn("group cursor-pointer", x.status === "new" && "font-bold")}>
            <Td>{formatDate(x.createdAt)}</Td>
            <Td><Pill>{x.type === "service" ? "Service" : "Contact"}</Pill></Td>
            <Td>
              <Link href={`/inbox/${x.id}`} onClick={(e) => e.stopPropagation()}>{x.name}</Link>
              <br />
              <span className="text-[13px] font-normal text-ink-3">{x.email || x.phone}</span>
            </Td>
            <Td>
              {x.service ? x.service + (x.message ? " — " : "") : ""}
              {x.message.slice(0, 60)}
            </Td>
            <Td>{STATUS[x.status]}</Td>
            <Td className={x.emailStatus === "failed" ? "text-err" : undefined}>{x.emailStatus === "failed" ? "Email failed" : "Emailed"}</Td>
          </tr>
        ))}
        {!rows.length && (
          <tr><Td colSpan={6} className="text-ink-3">No enquiries match.</Td></tr>
        )}
      </Table>
    </>
  );
}
