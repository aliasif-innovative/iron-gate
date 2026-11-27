"use client";

import { useId, useState } from "react";
import { COLLECTIONS, type CollectionField, type CollectionSpec } from "@/lib/collections";
import { updateDb, useDb } from "@/lib/store";
import { toast } from "@/lib/toast";
import type { CollectionKey, Database } from "@/lib/types";
import { cn, nextId, slugify } from "@/lib/utils";
import { CollectionMeta } from "./CollectionMeta";
import { AddButton, Button } from "./ui/Button";
import { CharCount, Checkbox, Field, Input, Select, Textarea } from "./ui/form";
import { ImageBox } from "./ui/ImageBox";
import { PageHead } from "./ui/layout";

type Item = { id: number } & Record<string, unknown>;
/* the generic editor treats every collection as a list of loose records */
const listOf = (db: Database, key: CollectionKey) => db[key] as unknown as Item[];

/** List editor with per-item save, delete and drag-to-reorder */
export function CollectionEditor({ name }: { name: CollectionKey }) {
  const spec = COLLECTIONS[name];
  const items = listOf(useDb(), name);
  const [dragFrom, setDragFrom] = useState<number | null>(null);
  const [dragOver, setDragOver] = useState<number | null>(null);

  const endDrag = () => {
    setDragFrom(null);
    setDragOver(null);
  };

  function add() {
    const item: Item = { id: nextId(items), ...spec.blank };
    updateDb(name, item.id, { added: true }, (db) => void listOf(db, name).push(item));
    setTimeout(() => window.scrollTo(0, document.body.scrollHeight));
  }

  function drop(to: number) {
    if (dragFrom === null) return;
    const from = dragFrom;
    const ok = updateDb(name, items[from].id, { reordered: true }, (db) => {
      const list = listOf(db, name);
      const [moved] = list.splice(from, 1);
      list.splice(to, 0, moved);
    });
    endDrag();
    if (ok) toast("Order saved");
  }

  return (
    <>
      <PageHead title={spec.title} sub={spec.sub} />
      <CollectionMeta id={name} label={spec.title} />
      <div>
        {items.map((item, i) => (
          <ItemCard
            key={item.id}
            name={name}
            spec={spec}
            item={item}
            isDragOver={dragOver === i}
            onDragStart={() => setDragFrom(i)}
            onDragOver={(e) => {
              if (dragFrom === null) return;
              e.preventDefault();
              setDragOver(i);
            }}
            onDrop={(e) => {
              if (dragFrom === null) return;
              e.preventDefault();
              drop(i);
            }}
            onDragEnd={endDrag}
          />
        ))}
      </div>
      <AddButton onClick={add}>{spec.addLabel}</AddButton>
    </>
  );
}

interface ItemProps {
  name: CollectionKey;
  spec: CollectionSpec;
  item: Item;
  isDragOver: boolean;
  onDragStart: () => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onDragEnd: () => void;
}

function ItemCard({ name, spec, item, isDragOver, onDragStart, onDragOver, onDrop, onDragEnd }: ItemProps) {
  const [draft, setDraft] = useState<Item>(item);
  /* only draggable while the grip is held, so text selection keeps working */
  const [draggable, setDraggable] = useState(false);
  const set = (key: string, value: unknown) => setDraft((d) => ({ ...d, [key]: value }));

  function save() {
    const next = { ...draft };
    if (name === "blog" && !next.slug) next.slug = slugify(String(next.title ?? ""));
    const ok = updateDb(name, item.id, next, (db) => {
      const list = listOf(db, name);
      const i = list.findIndex((x) => x.id === item.id);
      if (i >= 0) list[i] = next;
    });
    setDraft(next);
    if (ok) toast("Saved");
  }

  function remove() {
    if (!confirm("Delete this item?")) return;
    const ok = updateDb(name, item.id, { deleted: item.id }, (db) => {
      const list = listOf(db, name);
      const i = list.findIndex((x) => x.id === item.id);
      if (i >= 0) list.splice(i, 1);
    });
    if (ok) toast("Deleted");
  }

  return (
    <div
      draggable={draggable}
      onDragStart={(e) => {
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", String(item.id));
        onDragStart();
      }}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={() => {
        setDraggable(false);
        onDragEnd();
      }}
      className={cn(
        "mb-3 flex gap-4 rounded-[18px] border bg-midnight px-5 py-4.5 transition-[border-color,translate,box-shadow] duration-350 ease-smooth hover:shadow-[0_10px_26px_-16px_rgb(0_0_0/0.6)] compact:flex-wrap",
        isDragOver ? "translate-y-1 border-indigo-soft" : "border-line hover:border-indigo-soft/30",
      )}
    >
      <span
        title="Drag to reorder"
        onMouseDown={() => setDraggable(true)}
        onMouseUp={() => setDraggable(false)}
        className="cursor-grab select-none pt-1.5 text-xl leading-none tracking-[-2px] text-ink-3 transition-colors hover:text-white"
      >
        ⠿
      </span>
      {spec.image && (
        <ImageBox label={spec.image} wide={spec.wide} logo={spec.image === "Logo"} value={String(draft.image ?? "")} onChange={(v) => set("image", v)} />
      )}
      <div className="min-w-0 flex-1">
        <div className={cn(spec.fields.length > 2 && !spec.vis && "grid grid-cols-2 gap-3.5 compact:grid-cols-1")}>
          {spec.fields.map((field) => (
            <ItemField key={field.key} field={field} value={String(draft[field.key] ?? "")} onChange={(v) => set(field.key, v)} />
          ))}
        </div>
        {spec.vis && <Checkbox label="Visible" checked={Boolean(draft.visible)} onChange={(e) => set("visible", e.target.checked)} />}
      </div>
      <div className="flex flex-col gap-2">
        <Button variant="primary" onClick={save}>Save</Button>
        <Button variant="danger" onClick={remove}>Delete</Button>
      </div>
    </div>
  );
}

function ItemField({ field, value, onChange }: { field: CollectionField; value: string; onChange: (v: string) => void }) {
  const id = useId();
  return (
    <Field label={field.label} htmlFor={id}>
      {field.type === "area" ? (
        <Textarea id={id} rows={field.key === "body" ? 6 : 3} value={value} onChange={(e) => onChange(e.target.value)} />
      ) : field.type === "status" ? (
        <Select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </Select>
      ) : (
        <Input id={id} type={field.type} value={value} onChange={(e) => onChange(e.target.value)} />
      )}
      <CharCount value={value} max={field.max} />
    </Field>
  );
}
