"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button, buttonClass } from "@/components/ui/Button";
import { Row, Select, Textarea } from "@/components/ui/form";
import { BackLink, Card, Grid2, PageTitle, Pill } from "@/components/ui/layout";
import { STATUS } from "@/lib/enquiries";
import { updateDb, useDb } from "@/lib/store";
import { toast } from "@/lib/toast";
import type { Enquiry, EnquiryStatus } from "@/lib/types";
import { cn, formatDate } from "@/lib/utils";

export default function EnquiryPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const enquiry = useDb().enquiries.find((x) => x.id === Number(id));

  useEffect(() => {
    if (!enquiry) router.replace("/inbox");
  }, [enquiry, router]);

  return enquiry ? <EnquiryDetail key={enquiry.id} enquiry={enquiry} /> : null;
}

function EnquiryDetail({ enquiry: x }: { enquiry: Enquiry }) {
  const [status, setStatus] = useState<EnquiryStatus>(x.status);
  const [notes, setNotes] = useState(x.notes);
  const failed = x.emailStatus === "failed";
  const reply = x.email
    ? `mailto:${encodeURIComponent(x.email)}?subject=${encodeURIComponent("Re: your enquiry to Irongate Security")}`
    : `tel:${x.phone}`;

  function patch(change: Partial<Enquiry>, log: unknown, message: string) {
    const ok = updateDb("inbox", x.id, log, (db) => {
      const target = db.enquiries.find((q) => q.id === x.id);
      if (target) Object.assign(target, change);
    });
    if (ok) toast(message);
  }

  /* removing it makes the page redirect back to the inbox */
  const remove = () =>
    updateDb("inbox", x.id, { deleted: true }, (db) => void (db.enquiries = db.enquiries.filter((q) => q.id !== x.id)));

  return (
    <>
      <BackLink href="/inbox">Inbox</BackLink>
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <Pill>{x.type === "service" ? "Service request" : "Contact"}</Pill>
          <PageTitle className="mt-2.5">{x.name}</PageTitle>
          <div className="mt-1.5 text-ink-3">
            {[x.email, x.phone].filter(Boolean).join(" · ")} · {formatDate(x.createdAt)} (Dubai) · from {x.source}
          </div>
        </div>
        <a className={buttonClass({ variant: "white" })} href={reply}>Reply</a>
      </div>
      <Card className="mb-4.5 whitespace-pre-wrap break-words">
        {x.message || "—"}
        {x.service && <div className="mt-2.5 text-ink-3">Service: {x.service}</div>}
        {x.website && <div className="text-ink-3">Website: {x.website}</div>}
      </Card>
      <Grid2 className="stagger">
        <Card>
          <b>Status</b>
          <div className="mt-2.5">
            <Row>
              <Select value={status} aria-label="Status" onChange={(e) => setStatus(e.target.value as EnquiryStatus)}>
                {Object.entries(STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </Select>
              <Button className="shrink-0" onClick={() => patch({ status }, { status }, "Status updated")}>Update</Button>
            </Row>
          </div>
          <p className="mb-1 mt-[22px]"><b>Notification email</b></p>
          <div className={cn(failed && "text-err")}>{failed ? "Failed to send" : "Emailed"}</div>
        </Card>
        <Card>
          <b>Internal notes</b>
          <Textarea rows={5} className="my-2.5" placeholder="Only visible in the admin" aria-label="Internal notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
          <Button onClick={() => patch({ notes }, { notes: "updated" }, "Notes saved")}>Save notes</Button>
        </Card>
      </Grid2>
      <details>
        <summary className="mt-[26px] cursor-pointer py-1.5 text-err">Delete this enquiry…</summary>
        <Card className="mt-2.5">
          <p className="mb-4 text-ink-3">This permanently removes the enquiry.</p>
          <Button variant="danger" onClick={remove}>Delete permanently</Button>
        </Card>
      </details>
    </>
  );
}
