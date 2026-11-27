import type { Enquiry, EnquiryStatus } from "./types";

export const STATUS: Record<EnquiryStatus, string> = { new: "New", in_progress: "In progress", replied: "Replied", closed: "Closed", spam: "Spam" };

export function exportCsv(enquiries: Enquiry[]) {
  const cols = ["createdAt", "type", "name", "email", "phone", "service", "website", "message", "status", "emailStatus", "notes"] as const;
  /* a leading = + - @ would be run as a formula by spreadsheet apps (phone numbers are left alone) */
  const quote = (v: unknown) => `"${String(v ?? "").replace(/^(?=[=@\t\r]|[+-](?![\d\s]))/, "'").replace(/"/g, '""')}"`;
  const rows = enquiries.map((x) => cols.map((c) => quote(c === "createdAt" ? new Date(x[c]).toISOString() : x[c])).join(","));
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([[cols.join(","), ...rows].join("\n")], { type: "text/csv" }));
  a.download = "irongate-enquiries.csv";
  a.click();
  URL.revokeObjectURL(a.href);
}
