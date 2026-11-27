"use client";

import { listClass, listRowClass, PageHead } from "@/components/ui/layout";
import { useDb } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function AuditPage() {
  const { audit } = useDb();
  return (
    <>
      <PageHead title="Audit log" />
      <div className={listClass}>
        {audit.map((a, i) => (
          <div key={`${a.ts}-${i}`} className={cn(listRowClass, "items-start font-mono text-[13px] compact:flex-wrap")}>
            <span className="w-[170px] shrink-0 text-ink-3 compact:w-auto">{new Date(a.ts).toLocaleString()}</span>
            <span className="w-[110px] shrink-0 text-indigo-soft compact:w-auto">{a.module}</span>
            <span className="w-[150px] shrink-0 overflow-hidden text-ellipsis compact:w-auto">{a.id}</span>
            <span className="flex-1 break-all text-right text-ink-3">{a.data}</span>
          </div>
        ))}
        {!audit.length && <div className={cn(listRowClass, "text-ink-3")}>No changes recorded yet.</div>}
      </div>
    </>
  );
}
