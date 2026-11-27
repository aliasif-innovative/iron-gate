import type { CollectionKey } from "./types";

export type FieldType = "text" | "url" | "area" | "status";
export interface CollectionField { key: string; label: string; type: FieldType; max?: number }

export interface CollectionSpec {
  title: string;
  sub: string;
  addLabel: string;
  fields: CollectionField[];
  blank: Record<string, string | boolean>;
  /** label of the image box, if the items have an image */
  image?: string;
  wide?: boolean;
  /** items have a "Visible" toggle */
  vis?: boolean;
}

const f = (key: string, label: string, type: FieldType, max?: number): CollectionField => ({ key, label, type, max });

export const COLLECTIONS: Record<CollectionKey, CollectionSpec> = {
  hero: {
    title: "Hero slides", sub: "Homepage carousel (5 slides on the live site).", wide: true, image: "Image", vis: true, addLabel: "+ Add slide",
    fields: [f("caption", "Caption", "text"), f("link", "Link (route)", "text")],
    blank: { caption: "", link: "/", image: "", visible: true },
  },
  group: {
    title: "Our Group", sub: "Companies shown in the “Our Group” menu and section.", image: "Logo", vis: true, addLabel: "+ Add company",
    fields: [f("name", "Name", "text"), f("url", "Website URL", "url")],
    blank: { name: "", url: "https://", image: "", visible: true },
  },
  testimonials: {
    title: "Testimonials", sub: "“Field reports” on the homepage.", vis: true, addLabel: "+ Add testimonial",
    fields: [f("quote", "Quote", "area"), f("name", "Name", "text"), f("role", "Role / company", "text")],
    blank: { quote: "", name: "", role: "", visible: true },
  },
  faqs: {
    title: "FAQs", sub: "The live site has no FAQ section yet — content here is ready for when it is added.", vis: true, addLabel: "+ Add FAQ",
    fields: [f("q", "Question", "text"), f("a", "Answer", "area")],
    blank: { q: "", a: "", visible: true },
  },
  blog: {
    title: "Blog", sub: "Articles listed at /blog.", wide: true, image: "Cover", addLabel: "+ New post",
    fields: [
      f("title", "Title", "text"), f("slug", "Slug", "text"), f("excerpt", "Excerpt", "area"), f("body", "Body", "area"),
      f("metaTitle", "Meta title (SEO)", "text", 60), f("metaDescription", "Meta description (SEO)", "area", 160), f("status", "Status", "status"),
    ],
    blank: { title: "", slug: "", excerpt: "", body: "", metaTitle: "", metaDescription: "", image: "", status: "draft" },
  },
};
