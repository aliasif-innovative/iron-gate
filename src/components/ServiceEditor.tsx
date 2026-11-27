"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { loadDb, updateDb, useDb } from "@/lib/store";
import { toast } from "@/lib/toast";
import type { Service } from "@/lib/types";
import { clone, cn, slugify } from "@/lib/utils";
import { AddButton, Button } from "./ui/Button";
import { Checkbox, Field, FormBar, Hint, Input, Row, SectionTitle, Select, Textarea } from "./ui/form";
import { ImageBox } from "./ui/ImageBox";
import { BackLink, Grid2, PageHead } from "./ui/layout";
import { MetaBox } from "./ui/MetaBox";

const NEW_IDS = ["new", "new-area", "new-sub"];
const isNewId = (id: string) => NEW_IDS.includes(id);
const NEW_TYPE = "__new__";

const blankSeo = () => ({ title: "", description: "", noindex: false });
const blankService = (sort: number): Service => ({
  id: "", parent: "", name: "", summary: "", bullets: [], route: "", sort, image: "", heroImage: "", visible: true,
  detail: { h1: "", intro: "", cta: true, sections: [] },
  seo: blankSeo(),
});

const TABS = [["service", "Service"], ["detail", "Detail Page"], ["seo", "SEO"]] as const;
type Tab = (typeof TABS)[number][0];

/** Enter in a single-line "add" input should add, not submit the whole form */
const onEnter = (action: () => void) => (e: React.KeyboardEvent) => {
  if (e.key !== "Enter") return;
  e.preventDefault();
  action();
};

export function ServiceEditor({ routeId }: { routeId: string }) {
  const router = useRouter();
  const services = useDb().services;
  const isNew = isNewId(routeId);
  const [initial] = useState<Service | null>(() => {
    const all = loadDb().services;
    const found = isNew ? blankService(all.length) : all.find((s) => s.id === routeId);
    return found ? { ...clone(found), seo: found.seo ?? blankSeo() } : null;
  });
  const [s, setService] = useState<Service>(() => initial ?? blankService(0));
  const [tab, setTab] = useState<Tab>("service");
  /* null = the ID still follows the name */
  const [typedId, setTypedId] = useState<string | null>(null);
  const [addToForm, setAddToForm] = useState(isNew);
  const [addingType, setAddingType] = useState(false);
  const [newType, setNewType] = useState("");
  const [bullet, setBullet] = useState("");

  useEffect(() => {
    if (!initial) router.replace("/services");
  }, [initial, router]);

  if (!initial) return null;

  const patch = (change: Partial<Service>) => setService((prev) => ({ ...prev, ...change }));
  const patchDetail = (change: Partial<Service["detail"]>) => setService((prev) => ({ ...prev, detail: { ...prev.detail, ...change } }));
  const sections = s.detail.sections;
  const patchSection = (index: number, change: Partial<(typeof sections)[number]>) =>
    patchDetail({ sections: sections.map((sec, i) => (i === index ? { ...sec, ...change } : sec)) });

  const seo = s.seo ?? blankSeo();
  const tops = services.filter((x) => !x.parent && x.id !== s.id);
  const hasChildren = !isNew && services.some((x) => x.parent === s.id);
  const idInput = isNew ? (typedId ?? slugify(s.name)) : s.id;

  function addType() {
    const name = newType.trim();
    if (!name) return toast("Type a name first.", true);
    const base = slugify(name);
    if (!base) return toast("Use letters or numbers in the name.", true);
    let id = base, n = 2;
    while (services.some((x) => x.id === id) || isNewId(id)) id = `${base}-${n++}`;
    const ok = updateDb("services", id, { created: "service area" }, (db) => void db.services.push({ ...blankService(db.services.length), id, name, route: `/${id}` }));
    patch({ parent: id });
    setNewType("");
    setAddingType(false);
    if (ok) toast(`Type “${name}” added`);
  }

  function addBullet() {
    patch({ bullets: [...s.bullets, bullet.trim()] });
    setBullet("");
  }

  function save(e: React.FormEvent) {
    e.preventDefault();
    const id = isNew ? slugify(idInput || s.name) : s.id;
    if (!id || !s.name.trim()) {
      setTab("service");
      return toast("Name is required.", true);
    }
    if (isNew && (isNewId(id) || services.some((x) => x.id === id))) return toast("That ID is reserved or already exists.", true);
    const record: Service = { ...s, id, route: s.route || `/${s.parent ? `${s.parent}/` : ""}${id}` };
    const ok = updateDb("services", id, { id, created: isNew }, (db) => {
      if (isNew) {
        db.services.push(record);
        if (addToForm && !db.home.form.services.includes(record.name)) db.home.form.services.push(record.name);
      } else {
        const i = db.services.findIndex((x) => x.id === id);
        if (i >= 0) db.services[i] = record;
      }
    });
    setService(record);
    if (ok) toast(isNew ? "Service created" : "Saved");
    if (isNew) router.replace(`/services/${encodeURIComponent(id)}`);
  }

  function remove() {
    if (services.some((x) => x.parent === s.id)) return toast("Delete or move its sub-pages first.", true);
    if (!confirm(`Delete “${s.name}”?`)) return;
    const ok = updateDb("services", s.id, { deleted: s.id }, (db) => void (db.services = db.services.filter((x) => x.id !== s.id)));
    if (ok) toast("Service deleted");
    router.replace("/services");
  }

  return (
    <>
      <BackLink href="/services">Services</BackLink>
      <PageHead title={isNew ? "New service" : s.name} />
      <div className="mb-[26px] flex gap-1.5 border-b border-line" role="tablist">
        {TABS.map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={cn("-mb-px border-b-2 px-[22px] py-3 transition-colors duration-250", tab === key ? "border-indigo-soft text-indigo-soft" : "border-transparent text-ink-3")}
          >
            {label}
          </button>
        ))}
      </div>
      <form onSubmit={save} noValidate>
        {tab === "service" && (
          <div>
            <Grid2>
              <Field label="ID (slug)" htmlFor="s_id">
                <Input id="s_id" type="text" readOnly={!isNew} placeholder="auto from name" value={idInput} onChange={(e) => setTypedId(e.target.value)} onBlur={() => setTypedId((v) => (v ? slugify(v) : null))} />
                <Hint>{isNew ? "Filled from the name — cannot change after save" : "Locked after first save"}</Hint>
              </Field>
              <Field label="Type" htmlFor="s_parent">
                {hasChildren ? (
                  <>
                    <Select id="s_parent" disabled><option>Top-level service area</option></Select>
                    <Hint>This service has sub-pages, so it stays a top-level service area.</Hint>
                  </>
                ) : (
                  <>
                    <Select
                      id="s_parent"
                      value={addingType ? NEW_TYPE : s.parent}
                      onChange={(e) => {
                        const v = e.target.value;
                        setAddingType(v === NEW_TYPE);
                        patch({ parent: v === NEW_TYPE ? "" : v });
                      }}
                    >
                      <option value="">— Top-level service (becomes its own service area) —</option>
                      {tops.map((t) => <option key={t.id} value={t.id}>Under: {t.name}</option>)}
                      <option value={NEW_TYPE}>＋ Add new type…</option>
                    </Select>
                    {addingType ? (
                      <div className="mt-2.5">
                        <Row>
                          <Input type="text" autoFocus placeholder="New type name, e.g. Cyber Patrol Services" aria-label="New type name" value={newType} onChange={(e) => setNewType(e.target.value)} onKeyDown={onEnter(addType)} />
                          <Button variant="primary" className="shrink-0" onClick={addType}>Add type</Button>
                          <Button className="shrink-0" onClick={() => setAddingType(false)}>Cancel</Button>
                        </Row>
                      </div>
                    ) : (
                      <Hint>Pick an existing type, keep it top-level, or add a brand-new type.</Hint>
                    )}
                  </>
                )}
              </Field>
            </Grid2>
            <Field label="Name" htmlFor="s_name">
              <Input id="s_name" type="text" value={s.name} placeholder="e.g. Cyber Patrol Services" onChange={(e) => patch({ name: e.target.value })} />
            </Field>
            <Field label="Summary" htmlFor="s_summary">
              <Textarea id="s_summary" rows={5} value={s.summary} onChange={(e) => patch({ summary: e.target.value })} />
            </Field>
            <Field label={<>Protection points <small className="font-normal text-ink-3">(shown as bullets on the service card)</small></>}>
              {s.bullets.map((b, i) => (
                <Row key={i}>
                  <Input type="text" value={b} aria-label={`Protection point ${i + 1}`} onChange={(e) => patch({ bullets: s.bullets.map((x, j) => (j === i ? e.target.value : x)) })} />
                  <Button variant="danger" size="icon" aria-label="Remove" onClick={() => patch({ bullets: s.bullets.filter((_, j) => j !== i) })}>✕</Button>
                </Row>
              ))}
              <Row>
                <Input type="text" placeholder="Protection point" value={bullet} onChange={(e) => setBullet(e.target.value)} onKeyDown={onEnter(addBullet)} />
                <Button className="shrink-0" onClick={addBullet}>+ Add</Button>
              </Row>
            </Field>
            <Grid2>
              <Field label="Route" htmlFor="s_route">
                <Input id="s_route" type="text" value={s.route} placeholder="auto from parent + slug" onChange={(e) => patch({ route: e.target.value })} />
              </Field>
              <Field label="Sort order" htmlFor="s_sort">
                <Input id="s_sort" type="number" value={s.sort} onChange={(e) => patch({ sort: Number(e.target.value) || 0 })} />
              </Field>
            </Grid2>
            <Field>
              <ImageBox label="Card image" wide large value={s.image} onChange={(image) => patch({ image })} />
            </Field>
            <Field>
              <Checkbox label="Visible on site" checked={s.visible} onChange={(e) => patch({ visible: e.target.checked })} />
            </Field>
            {isNew && (
              <Field>
                <Checkbox label="Also add to the consultation form “Service” dropdown" checked={addToForm} onChange={(e) => setAddToForm(e.target.checked)} />
              </Field>
            )}
          </div>
        )}

        {tab === "seo" && (
          <div>
            <MetaBox heading="SEO meta · this page" rows={3} titlePlaceholder={s.detail.h1 || s.name} value={seo} onChange={(v) => patch({ seo: { ...seo, ...v } })}>
              <Checkbox label="Hide this page from search engines (noindex)" checked={seo.noindex} onChange={(e) => patch({ seo: { ...seo, noindex: e.target.checked } })} />
            </MetaBox>
          </div>
        )}

        {tab === "detail" && (
          <div>
            <Field>
              <ImageBox label="Page hero image" wide large value={s.heroImage} onChange={(heroImage) => patch({ heroImage })} />
            </Field>
            <Field label="Page heading (H1)" htmlFor="d_h1">
              <Input id="d_h1" type="text" value={s.detail.h1} onChange={(e) => patchDetail({ h1: e.target.value })} />
            </Field>
            <Field label="Intro" htmlFor="d_intro">
              <Textarea id="d_intro" rows={6} value={s.detail.intro} onChange={(e) => patchDetail({ intro: e.target.value })} />
            </Field>
            <SectionTitle>Content sections</SectionTitle>
            {sections.map((sec, si) => (
              <div key={si} className="mb-3.5 rounded-[18px] border border-line bg-midnight p-4">
                <div className="mb-2.5 flex justify-between text-[13px] text-ink-3">
                  <span>Section {si + 1}</span>
                  <Button variant="danger" size="sm" onClick={() => patchDetail({ sections: sections.filter((_, i) => i !== si) })}>Remove section</Button>
                </div>
                <Field>
                  <Input type="text" placeholder="Section heading" aria-label="Section heading" value={sec.title} onChange={(e) => patchSection(si, { title: e.target.value })} />
                </Field>
                {sec.paras.map((p, pi) => (
                  <Row key={pi}>
                    <Textarea rows={4} aria-label={`Paragraph ${pi + 1}`} value={p} onChange={(e) => patchSection(si, { paras: sec.paras.map((x, i) => (i === pi ? e.target.value : x)) })} />
                    <Button variant="danger" size="icon" aria-label="Remove paragraph" onClick={() => patchSection(si, { paras: sec.paras.filter((_, i) => i !== pi) })}>✕</Button>
                  </Row>
                ))}
                <Button size="sm" onClick={() => patchSection(si, { paras: [...sec.paras, ""] })}>+ Add paragraph</Button>
              </div>
            ))}
            <AddButton onClick={() => patchDetail({ sections: [...sections, { title: "", paras: [""] }] })}>+ Add section</AddButton>
            <div className="mt-4.5">
              <Checkbox label="Show “Peace of Mind Starts Now” call to action" checked={s.detail.cta} onChange={(e) => patchDetail({ cta: e.target.checked })} />
            </div>
          </div>
        )}
        <FormBar>
          <Button type="submit" variant="primary">{isNew ? "Create service" : "Save changes"}</Button>
        </FormBar>
      </form>
      {!isNew && (
        <FormBar>
          <Button variant="danger" onClick={remove}>Delete service</Button>
        </FormBar>
      )}
    </>
  );
}
