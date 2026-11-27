/* Declarative specs for the single-record content forms */
import type { Database } from "./types";
import { clone } from "./utils";

export type FormDraft = Record<string, unknown>;

export type FormField =
  | { kind: "section"; title: string }
  | { kind: "meta"; path: string; label: string }
  | { kind: "text" | "email" | "url"; path: string; label: string; max?: number; hint?: string }
  | { kind: "area"; path: string; label: string; rows?: number; max?: number; hint?: string }
  | { kind: "image"; path: string; label: string; logo?: boolean }
  | { kind: "list"; path: string; label: string; locked?: boolean; placeholder?: string; hint?: string }
  | { kind: "pairs"; path: string; step?: string; sub: { key: string; label: string; type: "text" | "url" | "area" }[] };

export interface FormSpec {
  title: string;
  sub?: string;
  fields: FormField[];
  read: (db: Database) => FormDraft;
  write: (db: Database, draft: FormDraft) => void;
}

const section = (title: string): FormField => ({ kind: "section", title });
const meta = (key: string, label: string, prefix = "meta"): FormField => ({ kind: "meta", path: `${prefix}.${key}`, label });
const text = (path: string, label: string, max?: number): FormField => ({ kind: "text", path, label, max });
const email = (path: string, label: string): FormField => ({ kind: "email", path, label });
const url = (path: string, label: string): FormField => ({ kind: "url", path, label });
const area = (path: string, label: string, rows?: number, max?: number, hint?: string): FormField => ({ kind: "area", path, label, rows, max, hint });
const image = (path: string, label: string, logo?: boolean): FormField => ({ kind: "image", path, label, logo });
/** list with a fixed number of entries */
const locked = (path: string, label: string): FormField => ({ kind: "list", path, label, locked: true });

const loose = <T,>(v: T) => clone(v) as unknown as FormDraft;

export type FormName = "home" | "about" | "assessment" | "settings";

export const FORMS: Record<FormName, FormSpec> = {
  home: {
    title: "Homepage",
    sub: "Copy shown on the homepage, in page order.",
    read: (db) => loose(db.home),
    write: (db, d) => void (db.home = d as unknown as Database["home"]),
    fields: [
      section("Page SEO"), meta("page", "Homepage"),
      section("Hero"), text("hero.headline", "Headline"), text("hero.subheading", "Subheading"), text("hero.tagline", "Tagline"),
      text("hero.cta1", "Primary button"), text("hero.cta2", "Brochure button"), meta("hero", "Hero section"),
      section("Section images"), image("images.background", "Section background (glass skyscrapers)"), image("images.sectors", "Sectors image"),
      section("Intro"), text("intro.heading", "Heading"), text("intro.text", "Text"), text("intro.button", "Button"), meta("intro", "Intro section"),
      section("Why choose Irongate Security"), text("why.eyebrow", "Eyebrow"), text("why.heading", "Heading"), area("why.p1", "Intro paragraph"),
      text("why.approachLead", "Approach — lead-in"), locked("why.approach", "Approach items (4, locked)"), text("why.approachTail", "Approach — closing"),
      area("why.coverageLead", "Coverage — lead-in"), locked("why.coverage", "Coverage items (10, locked)"), area("why.coverageTail", "Coverage — closing"),
      text("why.traitsLead", "Personnel — lead-in"), locked("why.traits", "Personnel traits (4, locked)"),
      area("why.closing", "Closing paragraph"), text("why.button", "Button"), meta("why", "Why choose section"),
      section("Services section"), text("services.heading", "Heading"), area("services.text", "Paragraph", 6),
      text("services.eyebrow", "Services eyebrow"), text("services.subheading", "Subheading"), area("services.intro", "Intro"), text("services.cardCta", "Card link label"), meta("services", "Services section"),
      section("Testimonials section"), text("testimonials.eyebrow", "Eyebrow"), text("testimonials.heading", "Heading"), area("testimonials.text", "Text"), meta("testimonials", "Testimonials section"),
      section("Call to action"), text("cta.eyebrow", "Eyebrow"), text("cta.heading", "Heading"), area("cta.text", "Text"), text("cta.button", "Button"), meta("cta", "Call to action section"),
      section("Consultation form"), text("form.title", "Title"), text("form.subtitle", "Subtitle"),
      { kind: "list", path: "form.services", label: "“Service” dropdown options", placeholder: "New service option" }, meta("form", "Consultation form"),
    ],
  },
  about: {
    title: "About page",
    sub: "Content of /about-us.",
    read: (db) => loose(db.about),
    write: (db, d) => void (db.about = d as unknown as Database["about"]),
    fields: [
      section("Page SEO"), meta("page", "About page"),
      section("Welcome"), text("heading", "Heading"), area("p1", "Paragraph 1", 5), area("p2", "Paragraph 2", 4), text("button", "Button"),
      section("Images"), image("images.hallway", "Hallway image"), image("images.executives", "Executives image"),
      section("Who we are / Mission / Vision"), locked("tabs", "Tab labels (3, locked)"),
      area("who", "Who are we?", 5), meta("who", "Who are we?"),
      area("mission", "Our mission", 4, undefined, "Not present in the page source when this panel was built — fill in to publish."), meta("mission", "Our mission"),
      area("vision", "Our vision", 4), meta("vision", "Our vision"), area("extra", "Closing paragraph", 5),
    ],
  },
  assessment: {
    title: "Site assessment",
    sub: "4 steps — count is locked, only text is editable.",
    read: (db) => ({ ...loose(db.home.assessment), steps: clone(db.assessment) }),
    write: (db, d) => {
      const { steps, ...rest } = d;
      db.home.assessment = rest as unknown as Database["home"]["assessment"];
      db.assessment = steps as Database["assessment"];
    },
    fields: [
      text("label", "Section label"), text("heading", "Heading"), area("text", "Intro text", 4), meta("page", "Site assessment section"),
      section("Steps"),
      { kind: "pairs", path: "steps", step: "STEP", sub: [{ key: "title", label: "Title", type: "text" }, { key: "body", label: "Caption", type: "area" }] },
    ],
  },
  settings: {
    title: "Site settings",
    read: (db) => ({ site: clone(db.settings), contact: clone(db.contactPage) }),
    write: (db, d) => {
      db.settings = d.site as Database["settings"];
      db.contactPage = d.contact as Database["contactPage"];
    },
    fields: [
      section("SEO & copy"), text("site.title", "Default meta title (site-wide)", 70), text("site.tagline", "Tagline", 90),
      area("site.description", "Default meta description (site-wide)", undefined, 160), area("site.summary", "Summary (OG / Twitter)", undefined, 170),
      section("Contact"), email("site.email", "Public email"), email("site.notifyTo", "Send enquiry notifications to"),
      text("site.phone", "Phone (display)"), text("site.phoneHref", "Phone (href, e.g. tel:971542340311)"), url("site.whatsapp", "WhatsApp link"),
      text("site.brochure", "Brochure PDF path or URL"),
      section("Address"), { kind: "list", path: "site.address", label: "Address lines", placeholder: "Address line", hint: "One line per entry" }, url("site.mapUrl", "Google Maps link"),
      section("Social links"), { kind: "pairs", path: "site.social", sub: [{ key: "label", label: "Label", type: "text" }, { key: "url", label: "URL", type: "url" }] },
      section("Logos"), image("site.logoWhite", "Logo — white (dark backgrounds)"), image("site.logoDark", "Logo — standard", true),
      image("site.logoMark", "Logo mark", true), image("site.poweredByLogo", "“Powered by LEXNIS” badge"),
      section("Footer"), text("site.footer", "Copyright line"), text("site.poweredBy", "Powered-by line"),
      section("Contact page (/contact-us)"), image("contact.image", "Contact page image"), text("contact.heading", "Heading"), area("contact.text", "Text"), meta("page", "Contact page", "contact.meta"),
      section("Blog page (/blog)"), meta("blog", "Blog index page", "site.meta"),
    ],
  },
};
