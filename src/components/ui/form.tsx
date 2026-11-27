import { cn } from "@/lib/utils";

const control =
  "w-full rounded-[11px] border border-navy bg-night px-3.5 py-3 outline-0 transition duration-150 hover:border-indigo focus:border-indigo-soft focus:shadow-[0_0_0_3px_rgb(169_169_220/0.15)] focus-visible:outline-0";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return <input className={cn(control, props.readOnly && "opacity-65", className)} {...props} />;
}
export function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <textarea className={cn(control, "min-h-22.5 resize-y", className)} {...props} />;
}
export function Select({ className, ...props }: React.ComponentProps<"select">) {
  return <select className={cn(control, "select-chevron appearance-none pr-[34px] disabled:opacity-70", className)} {...props} />;
}

export function Checkbox({ label, ...props }: React.ComponentProps<"input"> & { label: string }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-[9px] align-top">
      <span className="relative grid size-[19px] shrink-0 place-items-center">
        <input type="checkbox" className="peer size-full cursor-pointer appearance-none rounded-[5px] border border-indigo bg-night checked:border-indigo-soft checked:bg-indigo-soft" {...props} />
        <span className="pointer-events-none absolute mb-0.5 hidden h-[9px] w-[5px] rotate-45 border-b-2 border-r-2 border-night peer-checked:block" />
      </span>
      {label}
    </label>
  );
}

export function Label({ className, ...props }: React.ComponentProps<"label">) {
  return <label className={cn("mb-1.5 block font-medium", className)} {...props} />;
}

/** Label + control wrapper with standard bottom spacing */
export function Field({ label, htmlFor, children }: { label?: React.ReactNode; htmlFor?: string; children: React.ReactNode }) {
  return (
    <div data-field className="mb-4">
      {label && <Label htmlFor={htmlFor}>{label}</Label>}
      {children}
    </div>
  );
}

export function Hint({ children, warn }: { children: React.ReactNode; warn?: boolean }) {
  return <div className={cn("mt-[5px] text-[12.5px]", warn ? "text-warn" : "text-ink-3")}>{children}</div>;
}

export function CharCount({ value, max }: { value: string; max?: number }) {
  if (!max) return null;
  const n = value.length;
  return (
    <Hint warn={n > max}>
      {n}/{max}
      {n > max && " ⚠ exceeds recommended length"}
    </Hint>
  );
}

/** Row where the first child stretches */
export function Row({ children }: { children: React.ReactNode }) {
  return <div className="mb-2.5 flex gap-2.5 *:first:flex-1">{children}</div>;
}

export function FormBar({ children }: { children: React.ReactNode }) {
  return <div className="mt-[26px] flex items-center gap-3 border-t border-line pt-5">{children}</div>;
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-3 mt-[30px] font-mono text-[12px] font-semibold leading-[normal] uppercase tracking-[0.16em] text-ink-3">{children}</h2>;
}
