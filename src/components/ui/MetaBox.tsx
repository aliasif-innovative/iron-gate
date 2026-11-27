import { useId } from "react";
import type { SeoMeta } from "@/lib/types";
import { CharCount, Field, Input, Textarea } from "./form";

interface Props {
  heading: string;
  value: SeoMeta;
  onChange: (value: SeoMeta) => void;
  titlePlaceholder?: string;
  rows?: number;
  /** extra controls shown under the two fields */
  children?: React.ReactNode;
}

/** Meta title + description editor */
export function MetaBox({ heading, value, onChange, titlePlaceholder, rows = 2, children }: Props) {
  const id = useId();
  return (
    <div className="mb-[22px] mt-2 rounded-[14px] border border-dashed border-indigo bg-midnight/55 px-4.5 pb-4.5 pt-4 [&>[data-field]:last-child]:mb-0">
      <div className="mb-3.5 font-mono text-[11px] font-semibold leading-[normal] uppercase tracking-[0.16em] text-indigo-soft">{heading}</div>
      <Field label="Meta title" htmlFor={`${id}t`}>
        <Input id={`${id}t`} type="text" value={value.title} placeholder={titlePlaceholder || "Shown as the headline in Google results"} onChange={(e) => onChange({ ...value, title: e.target.value })} />
        <CharCount value={value.title} max={60} />
      </Field>
      <Field label="Meta description" htmlFor={`${id}d`}>
        <Textarea id={`${id}d`} rows={rows} value={value.description} placeholder="Short summary shown under the title" onChange={(e) => onChange({ ...value, description: e.target.value })} />
        <CharCount value={value.description} max={160} />
      </Field>
      {children}
    </div>
  );
}
