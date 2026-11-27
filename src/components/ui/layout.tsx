import Link from "next/link";
import { cn } from "@/lib/utils";

export function PageHead({ title, sub, action }: { title: string; sub?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-start justify-between gap-4">
      <div>
        <PageTitle>{title}</PageTitle>
        {sub && <div className="mt-1.5 text-ink-3">{sub}</div>}
      </div>
      {action}
    </div>
  );
}

export function PageTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h1 className={cn("font-display text-[40px] font-semibold lining-nums leading-[1.1] compact:text-[32px]", className)}>{children}</h1>;
}

export function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <div>
      <Link href={href} className="mb-2 inline-block text-[13px] text-ink-3 hover:text-white">
        ← {children}
      </Link>
    </div>
  );
}

export const cardClass = "rounded-[18px] border border-line bg-midnight";
export const liftClass =
  "transition-[background-color,border-color,translate,box-shadow] duration-350 ease-smooth hover:-translate-y-[3px] hover:border-indigo-soft/40 hover:shadow-[0_14px_34px_-14px_rgb(0_0_0/0.65)]";

export function Card({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn(cardClass, "px-5 py-4.5", className)} {...props} />;
}

export function Grid2({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("grid grid-cols-2 gap-3.5 compact:grid-cols-1", className)} {...props} />;
}

export function Pill({ children }: { children: React.ReactNode }) {
  return <span className="inline-block rounded-full border border-indigo px-3 py-[3px] text-[13px] font-normal">{children}</span>;
}

export const listClass = "overflow-hidden rounded-[18px] border border-line bg-midnight";
export const listLinkClass =
  "flex items-center justify-between gap-3.5 border-t border-line px-6 py-4 transition-[background-color,padding] duration-300 ease-smooth first:border-t-0 hover:bg-deep hover:pl-[30px]";
export const listRowClass = "flex justify-between gap-3.5 border-t border-line px-5 py-3.5 first:border-t-0";

/* ---------- table ---------- */
export function Table({ head, children }: { head: string[]; children: React.ReactNode }) {
  return (
    <table className="w-full border-separate border-spacing-0 overflow-hidden rounded-[18px] border border-line bg-midnight compact:block compact:overflow-x-auto">
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} className="px-4 py-4.5 text-left font-mono text-[12px] font-semibold leading-[normal] uppercase tracking-[0.12em] text-ink-3">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  );
}
export function Td({ className, ...props }: React.ComponentProps<"td">) {
  return <td className={cn("border-t border-line px-4 py-4.5 align-middle transition-colors duration-250 group-hover:bg-deep", className)} {...props} />;
}
