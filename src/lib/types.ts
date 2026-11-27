export interface SeoMeta {
  title: string;
  description: string;
}
export type MetaMap = Record<string, SeoMeta>;

export type EnquiryType = "contact" | "service";
export type EnquiryStatus = "new" | "in_progress" | "replied" | "closed" | "spam";

export interface Enquiry {
  id: number;
  type: EnquiryType;
  name: string;
  email: string;
  phone: string;
  service: string;
  website: string;
  message: string;
  status: EnquiryStatus;
  notes: string;
  emailStatus: "sent" | "failed";
  source: string;
  createdAt: number;
}

export interface HeroSlide { id: number; image: string; caption: string; link: string; visible: boolean }
export interface GroupCompany { id: number; name: string; url: string; image: string; visible: boolean }
export interface Testimonial { id: number; quote: string; name: string; role: string; visible: boolean }
export interface Faq { id: number; q: string; a: string; visible: boolean }
export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  image: string;
  status: string;
  metaTitle?: string;
  metaDescription?: string;
}

export interface Service {
  id: string;
  parent: string;
  name: string;
  summary: string;
  bullets: string[];
  route: string;
  sort: number;
  image: string;
  heroImage: string;
  visible: boolean;
  detail: { h1: string; intro: string; cta: boolean; sections: { title: string; paras: string[] }[] };
  seo?: SeoMeta & { noindex: boolean };
}

export interface Home {
  hero: { headline: string; subheading: string; tagline: string; cta1: string; cta2: string };
  intro: { heading: string; text: string; button: string };
  why: {
    eyebrow: string; heading: string; p1: string;
    approachLead: string; approach: string[]; approachTail: string;
    coverageLead: string; coverage: string[]; coverageTail: string;
    traitsLead: string; traits: string[];
    closing: string; button: string;
  };
  services: { heading: string; text: string; subheading: string; intro: string; eyebrow: string; cardCta: string };
  assessment: { heading: string; text: string; label: string; meta?: MetaMap };
  testimonials: { eyebrow: string; heading: string; text: string };
  images: { background: string; sectors: string };
  cta: { eyebrow: string; heading: string; text: string; button: string };
  form: { title: string; subtitle: string; services: string[] };
  meta?: MetaMap;
}

export interface About {
  heading: string; p1: string; p2: string; button: string;
  tabs: string[]; who: string;
  images: { hallway: string; executives: string };
  mission: string; vision: string; extra: string;
  meta?: MetaMap;
}

export interface ContactPage { image: string; heading: string; text: string; meta?: MetaMap }

export interface Settings {
  title: string; tagline: string; description: string; summary: string;
  email: string; phone: string; phoneHref: string; whatsapp: string;
  address: string[]; mapUrl: string; brochure: string; footer: string; poweredBy: string;
  logoWhite: string; logoDark: string; logoMark: string; poweredByLogo: string;
  notifyTo: string;
  social: { label: string; url: string }[];
  meta?: MetaMap;
}

export interface AuditEntry { ts: number; module: string; id: string; data: string }

/** Collections edited with the generic list editor */
export interface Collections {
  hero: HeroSlide[];
  group: GroupCompany[];
  testimonials: Testimonial[];
  faqs: Faq[];
  blog: BlogPost[];
}
export type CollectionKey = keyof Collections;

export interface Database extends Collections {
  version: number;
  user: { email: string; password: string };
  enquiries: Enquiry[];
  home: Home;
  services: Service[];
  assessment: { title: string; body: string }[];
  about: About;
  contactPage: ContactPage;
  settings: Settings;
  audit: AuditEntry[];
  collMeta?: MetaMap;
}
