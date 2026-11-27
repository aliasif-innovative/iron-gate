"use client";

import { useId, useState } from "react";
import { FORMS, type FormField, type FormName } from "@/lib/forms";
import { loadDb, updateDb } from "@/lib/store";
import { toast } from "@/lib/toast";
import type { SeoMeta } from "@/lib/types";
import { getPath, setPath } from "@/lib/utils";
import { Button } from "./ui/Button";
import { CharCount, Field, FormBar, Hint, Input, Row, SectionTitle, Textarea } from "./ui/form";
import { ImageBox } from "./ui/ImageBox";
import { Card, Grid2, PageHead } from "./ui/layout";
import { MetaBox } from "./ui/MetaBox";

export function FormView({ name }: { name: FormName }) {
  const spec = FORMS[name];
  const [draft, setDraft] = useState(() => spec.read(loadDb()));
  const set = (path: string, value: unknown) => setDraft((d) => setPath(d, path, value));

  function save(e: React.FormEvent) {
    e.preventDefault();
    if (updateDb(name, 1, { saved: true }, (db) => spec.write(db, draft))) toast("Saved");
  }

  return (
    <>
      <PageHead title={spec.title} sub={spec.sub} />
      <form onSubmit={save}>
        {spec.fields.map((field, i) => (
          <FieldView key={i} field={field} value={field.kind === "section" ? undefined : getPath(draft, field.path)} onChange={set} />
        ))}
        <FormBar>
          <Button type="submit" variant="primary">Save changes</Button>
        </FormBar>
      </form>
    </>
  );
}

function FieldView({ field, value, onChange }: { field: FormField; value: unknown; onChange: (path: string, value: unknown) => void }) {
  const id = useId();
  if (field.kind === "section") return <SectionTitle>{field.title}</SectionTitle>;

  const { path } = field;
  const str = typeof value === "string" ? value : "";

  switch (field.kind) {
    case "meta": {
      const m = value as Partial<SeoMeta> | undefined;
      return <MetaBox heading={`SEO meta · ${field.label}`} value={{ title: m?.title ?? "", description: m?.description ?? "" }} onChange={(v) => onChange(path, v)} />;
    }
    case "image":
      return (
        <Field>
          <ImageBox label={field.label} wide large logo={field.logo} value={str} onChange={(v) => onChange(path, v)} />
        </Field>
      );
    case "list":
      return <ListField field={field} items={(value as string[] | undefined) ?? []} onChange={(v) => onChange(path, v)} />;
    case "pairs": {
      const rows = (value as Record<string, string>[] | undefined) ?? [];
      const update = (i: number, key: string, v: string) => onChange(path, rows.map((r, j) => (j === i ? { ...r, [key]: v } : r)));
      return (
        <div>
          {rows.map((row, i) => {
            const inputs = field.sub.map((s) => (
              <Field key={s.key} label={s.label} htmlFor={`${id}${i}${s.key}`}>
                {s.type === "area" ? (
                  <Textarea id={`${id}${i}${s.key}`} rows={2} value={row[s.key] ?? ""} onChange={(e) => update(i, s.key, e.target.value)} />
                ) : (
                  <Input id={`${id}${i}${s.key}`} type={s.type} value={row[s.key] ?? ""} onChange={(e) => update(i, s.key, e.target.value)} />
                )}
              </Field>
            ));
            return (
              <Card key={i} className="mb-3">
                {field.step ? (
                  <>
                    <div className="mb-2.5 font-mono text-[12px] font-semibold leading-[normal] tracking-[0.14em] text-ink-3">{field.step} {i + 1}</div>
                    {inputs}
                  </>
                ) : (
                  <Grid2>{inputs}</Grid2>
                )}
              </Card>
            );
          })}
        </div>
      );
    }
    default:
      return (
        <Field label={field.label} htmlFor={id}>
          {field.kind === "area" ? (
            <Textarea id={id} rows={field.rows ?? 3} value={str} onChange={(e) => onChange(path, e.target.value)} />
          ) : (
            <Input id={id} type={field.kind} value={str} onChange={(e) => onChange(path, e.target.value)} />
          )}
          <CharCount value={str} max={field.max} />
          {field.hint && <Hint>{field.hint}</Hint>}
        </Field>
      );
  }
}

function ListField({ field, items, onChange }: { field: Extract<FormField, { kind: "list" }>; items: string[]; onChange: (items: string[]) => void }) {
  const [adding, setAdding] = useState("");
  const add = () => {
    onChange([...items, adding.trim()]);
    setAdding("");
  };
  return (
    <Field label={field.label}>
      {items.map((item, i) => (
        <Row key={i}>
          <Input type="text" value={item} aria-label={`${field.label} ${i + 1}`} onChange={(e) => onChange(items.map((x, j) => (j === i ? e.target.value : x)))} />
          {!field.locked && (
            <Button variant="danger" size="icon" aria-label="Remove" onClick={() => onChange(items.filter((_, j) => j !== i))}>✕</Button>
          )}
        </Row>
      ))}
      {!field.locked && (
        <Row>
          <Input
            type="text"
            value={adding}
            placeholder={field.placeholder || "Add item"}
            onChange={(e) => setAdding(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "Enter") return;
              e.preventDefault();
              add();
            }}
          />
          <Button className="shrink-0" onClick={add}>+ Add</Button>
        </Row>
      )}
      {field.hint && <Hint>{field.hint}</Hint>}
    </Field>
  );
}
