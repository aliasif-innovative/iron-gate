/* Seed data — copied from https://irongate-chi.vercel.app/ */
import type { Database, Service } from "./types";

const SITE = "https://irongate-chi.vercel.app";

function mkSvc(parent: string, id: string, name: string, summary: string, extra: Partial<Service> = {}): Service {
  return {
    id, parent, name, summary, bullets: [], route: "/" + (parent ? parent + "/" : "") + id,
    sort: 0, image: "", heroImage: "", visible: true,
    detail: { h1: "", intro: "", cta: true, sections: [] },
    ...extra,
  };
}

type ParentSeed = [id: string, name: string, summary: string, bullets: string[], children: [id: string, name: string][]];

const PARENTS: ParentSeed[] = [
  ["security-guards", "Security Guard", "Our Security Guard Services provide professional on-site protection for businesses, properties, and operational facilities across Dubai. Trained security personnel help manage access, monitor premises, deter unauthorized activity, and support a safe environment for employees, visitors, residents, and assets.", [],
    [["construction-site-security", "Construction Site Security"], ["hotel-security", "Hotel Security"], ["industrial-security", "Industrial Security"], ["mall-retail-security", "Mall Retail Security"], ["residential-security", "Residential Security"]]],
  ["event-security", "Event Security Management", "Our Event Security Management services help organizers maintain safe and well-controlled environments throughout corporate events, concerts, private functions, and public gatherings. Professional security teams support access management, crowd safety, venue protection, and smooth event operations.", [],
    [["concert-festival-security", "Concert & Festival Security"], ["corporate-event-security", "Corporate Event Security"], ["crowd-control-management", "Crowd Control & Management"], ["red-carpet-vip-entry-security", "Red Carpet & VIP Entry Security"], ["wedding-private-event-protection", "Wedding & Private Event Protection"]]],
  ["executive-bodyguard", "Executive Bodyguard Services", "Our Executive Bodyguard Services provide discreet personal protection for executives, VIPs, celebrities, and other high-profile individuals. Protection strategies are tailored around each client’s schedule, movements, public exposure, and specific security requirements.",
    ["Discreet personal protection for VIPs & celebrities", "Tailored strategies for individual schedules & movements", "Elite threat mitigation in high-exposure environments", "Uncompromising security for high-profile executives"],
    [["business-executive-security", "Business Executive Security"], ["celebrity-protection", "Celebrity Protection"], ["international-travel-security", "International Travel Security"], ["security-bouncers", "Security Bouncers"], ["vip-close-protection", "VIP Close Protection"]]],
  ["corporate-commercial-security", "Corporate & Commercial Security", "Our Corporate & Commercial Security solutions help businesses protect their people, premises, assets, and daily operations. From professional security personnel and patrols to risk assessment and security planning, our services are designed around the operational needs of modern organizations.",
    ["Protecting your people, assets & premises", "Seamless security for daily business operations", "Expert risk management & constant vigilance", "Trusted protection for modern organizations"],
    [["business-asset-protection", "Business Asset Protection"], ["corporate-security-personnel", "Corporate Security Personnel"], ["office-security-solutions", "Office Security Solutions"], ["patrol-surveillance-services", "Patrol & Surveillance Services"], ["risk-assessment-security-planning", "Risk Assessment & Security Planning"]]],
  ["front-of-house-concierge", "Front of House & Concierge", "Our Front of House & Concierge services combine hospitality with professional security awareness. Trained personnel support reception operations, visitor management, guest assistance, and access control while helping businesses and properties maintain a welcoming and secure environment.",
    ["Integrating hospitality with professional security awareness", "Trained personnel for reception & visitor management", "Comprehensive guest assistance & access control", "Maintaining a welcoming & secure environment"],
    [["front-desk-protection", "Front Desk Protection"], ["guest-assistance", "Guest Assistance"], ["reception-security", "Reception Security"], ["concierge-services", "Security Concierge Services"], ["visitor-management", "Visitor Management"]]],
  ["marshall-crowd-control", "Marshall & Crowd Control Services", "Our Marshall & Crowd Control Services support the safe movement of people and vehicles at events, venues, and busy facilities. Trained marshalls assist with crowd movement, traffic coordination, queue management, parking, and emergency response support.", [],
    [["emergency-response", "Emergency Response Support"], ["event-marshals", "Event Marshalls"], ["parking-marshals", "Parking Marshalls"], ["queue-management", "Queue Management"], ["traffic-coordination", "Traffic Coordination"]]]
];

function buildServices(): Service[] {
  const out: Service[] = []; let n = 0;
  PARENTS.forEach(p => {
    const parent = mkSvc("", p[0], p[1], p[2], { bullets: p[3], route: "/" + p[0], sort: n++ });
    out.push(parent);
    p[4].forEach(c => out.push(mkSvc(p[0], c[0], c[1], "", { sort: n++ })));
  });
  const byId = Object.fromEntries(out.map(s => [s.id, s]));
  byId["security-guards"].detail = {
    h1: "Security Guard Services in Dubai",
    intro: "Protecting people, property, and business operations requires more than simply placing security personnel at an entrance. Professional security guard services combine trained manpower, proactive risk management, and continuous site monitoring to create safer environments across residential, commercial, hospitality, industrial, and construction sectors. Whether securing a private community, corporate facility, shopping mall, or active project site, experienced security guards provide the confidence businesses and property owners need to operate without disruption.",
    cta: true,
    sections: [
      { title: "Dependable Manned Guarding", paras: ["At Irongate Security, we deliver dependable Manned Guarding in Dubai through highly trained professionals who are prepared to respond to evolving security challenges with vigilance, professionalism, and excellent customer service. As an established Security Guard Company in Dubai, we provide tailored guarding solutions designed around the operational needs of every client."] },
      { title: "Residential Security Guards", paras: ["Residential properties require security that protects both people and privacy. Our Residential Security Guards safeguard villas, gated communities, residential towers, and apartment complexes through access control, visitor management, perimeter patrols, and continuous monitoring. Every solution is designed to create a safe living environment while maintaining a welcoming atmosphere for residents and their guests."] },
      { title: "Hotel & Hospitality Security", paras: ["Hotels and hospitality venues demand a unique balance between guest experience and effective protection. Our hospitality security professionals help secure hotels, resorts, serviced apartments, and leisure facilities by monitoring public areas, managing access points, assisting guests, and responding quickly to security concerns without disrupting day-to-day operations."] },
      { title: "Mall & Retail Security", paras: ["Retail environments experience constant customer traffic that requires organized security management. Our mall and retail security services help shopping centers, commercial complexes, and retail outlets prevent theft, maintain order, manage crowds, and protect both tenants and visitors through visible, professional security personnel."] },
      { title: "Warehouse & Industrial Security", paras: ["Warehouses and industrial facilities contain valuable inventory, machinery, and operational infrastructure that require around-the-clock protection. Our industrial guarding solutions include perimeter patrols, access control, vehicle inspections, logistics supervision, and asset protection to help businesses minimize operational risks while maintaining productivity."] },
      { title: "Construction Site Security", paras: ["Construction sites remain vulnerable throughout every stage of development due to expensive equipment, building materials, and ongoing contractor activity. Our construction security teams provide controlled site access, routine patrols, equipment monitoring, and incident reporting to reduce theft, vandalism, and unauthorized entry while supporting safer project execution."] },
      { title: "Professional Security Solutions Tailored to Every Need", paras: ["Every property and business has its own security challenges, which is why standardized solutions rarely deliver the best results. Irongate Security develops customized guarding strategies based on site requirements, operational risks, and client expectations, ensuring every assignment receives the appropriate level of protection.", "Whether you require dedicated guards for residential communities, hospitality venues, retail destinations, industrial facilities, or construction projects, Irongate Security delivers reliable Uniformed Guard Services in Dubai backed by experienced professionals, responsive management, and industry-focused expertise."] }
    ]
  };
  byId["hotel-security"].name = "Hotel & Hospitality Security";
  byId["hotel-security"].detail = {
    h1: "Hotel & Hospitality Security",
    intro: "The hospitality industry depends on creating an environment where guests feel comfortable, welcomed, and above all, secure. Hotels, resorts, serviced apartments, and hospitality venues experience continuous movement of guests, employees, suppliers, and visitors throughout the day. Professional Hotel Security Services in Dubai help maintain this balance by protecting people and property without disrupting the guest experience.",
    cta: true,
    sections: [
      { title: "Trained Hospitality Security Personnel", paras: ["Irongate Security provides trained hospitality security personnel who understand that excellent security goes hand in hand with exceptional customer service. Our guards maintain a professional appearance, communicate respectfully with guests, and remain alert to potential security risks while preserving the welcoming atmosphere expected within premium hospitality environments."] },
      { title: "Security That Supports the Hospitality Experience", paras: ["Hospitality security requires more than simply monitoring entrances. Our Hospitality Security Guards in Dubai are trained to manage access control, monitor public areas, patrol hotel premises, supervise loading zones, assist during emergencies, and respond calmly to unexpected situations.", "Security personnel also coordinate closely with hotel management, concierge teams, housekeeping departments, and event organizers to ensure security procedures integrate seamlessly with daily operations. This collaborative approach allows hotels to maintain high service standards while strengthening guest safety."] },
      { title: "Protection for Hotels, Resorts, and Hospitality Venues", paras: ["Every hospitality property has unique operational requirements depending on its size, facilities, and visitor volume. As a trusted Resort Security Company in Dubai, Irongate Security develops tailored security solutions for luxury resorts, boutique hotels, business hotels, holiday accommodations, and mixed-use hospitality developments.", "Our guards monitor guest entrances, parking facilities, recreational areas, conference spaces, and restricted staff zones while remaining approachable whenever guests require assistance. Their presence helps prevent theft, unauthorized access, disturbances, and other operational risks that can affect both guests and business reputation."] },
      { title: "Professional Security That Reflects Your Brand", paras: ["Hospitality security should protect without feeling intimidating. Every member of our security team is trained to represent your establishment professionally while maintaining the highest standards of vigilance, courtesy, and discretion.", "Irongate Security delivers dependable Security Guard Services in Dubai through experienced personnel who understand both security operations and guest relations. Whether safeguarding a luxury hotel, international resort, or hospitality venue, our security solutions help create a safe environment where guests can relax with confidence and businesses can operate without interruption."] }
    ]
  };
  const A = SITE + "/assets/";
  const IMG: Record<string, [card: string, hero: string]> = {
    "security-guards": ["services/Manned-Security.jpg", "service-pages/security-guards/01-hero-security-guard-dubai.png"],
    "event-security": ["services/event-marshall-4.webp", "service-pages/event-security/event-security-management-1.jpg"],
    "executive-bodyguard": ["services/executive-bodyguard-2.webp", "service-pages/executive-bodyguard/executive-bodyguard-1.jpg"],
    "corporate-commercial-security": ["services/airport-security-officer-hand-held-metal-detector.jpg", "service-pages/corporate-commercial-security/cc-security-1-1.avif"],
    "front-of-house-concierge": ["services/reception-security-3.jpg", "service-pages/front-of-house-concierge/fh-lc-1.jpg"],
    "marshall-crowd-control": ["services/marshall-security-6-1.webp", "service-pages/marshall-crowd-control/marshall-security-1.jpg"]
  };
  Object.entries(IMG).forEach(([id, [card, hero]]) => { byId[id].image = A + card; byId[id].heroImage = A + hero; });
  return out;
}

export const SEED_VERSION = 2;

/** Factory, so that enquiry timestamps are relative to the moment of first load. */
export const createSeed = (): Database => ({
  version: SEED_VERSION,
  user: { email: "admin@irongatesecurity.ae", password: "irongate2026" },
  enquiries: [
    { id: 1, type: "contact", name: "Sample Enquiry", email: "sample@example.com", phone: "+971 50 000 0000", service: "", website: "", message: "Hello, I would like a quote for guarding at a residential tower in Dubai Marina.", status: "new", notes: "", emailStatus: "sent", source: "/contact-us", createdAt: Date.now() - 3600e3 },
    { id: 2, type: "service", name: "Sample Consultation", email: "", phone: "+971 55 111 2222", service: "Event Security", website: "", message: "", status: "new", notes: "", emailStatus: "sent", source: "/", createdAt: Date.now() - 26 * 3600e3 },
    { id: 3, type: "contact", name: "Test Failure", email: "test@example.com", phone: "", service: "", website: "", message: "Notification email example that failed to send.", status: "in_progress", notes: "", emailStatus: "failed", source: "/contact-us", createdAt: Date.now() - 4 * 86400e3 }
  ],
  home: {
    hero: { headline: "Trusted Security, Reliable Protection. Always!", subheading: "Security Services Company in Dubai", tagline: "Dedicated To Safety And Security", cta1: "GET A FREE CONSULTATION", cta2: "DOWNLOAD OUR BROCHURE" },
    intro: { heading: "Safeguarding People, Property and Assets", text: "Protecting businesses, communities and events with unmatched expertise", button: "Discover All Our Services" },
    why: {
      eyebrow: "YOUR TRUSTED GUARDIANS", heading: "Why Choose Irongate Security?",
      p1: "Irongate Security is a trusted Security Company in Dubai delivering professional protection solutions for businesses, properties, events, and high-profile clients.",
      approachLead: "Our approach combines",
      approach: ["Structured planning", "Trained personnel", "Proactive risk awareness", "Consistent service standards"],
      approachTail: "to ensure security remains reliable, responsive, and professionally managed.",
      coverageLead: "As a leading Private Security Company in Dubai, we provide integrated solutions covering",
      coverage: ["Guarding", "Event protection", "Executive security", "Corporate protection", "Access control", "Front-of-house services", "Mobile patrols", "Crowd management", "Traffic coordination", "Emergency support"],
      coverageTail: "This broad expertise allows us to address diverse security requirements while maintaining consistent operational standards.",
      traitsLead: "Our security professionals are carefully selected for",
      traits: ["Vigilance", "Communication", "Professionalism", "Reliability"],
      closing: "Supported by experienced security leadership, Irongate Security delivers Professional Security Solutions in Dubai tailored to each client’s environment, operational needs, and risk profile—providing dependable protection with accountability at every stage.",
      button: "ABOUT IRONGATE SECURITY"
    },
    services: {
      heading: "Diverse Security Services Across Dubai",
      text: "Security is not simply about responding to incidents it is about anticipating risks, protecting people and property, and creating environments where businesses and individuals can operate with confidence. As a professional Security Company in Dubai, Irongate Security provides comprehensive protection solutions for businesses, commercial properties, events, hospitality environments, and high-profile clients across the UAE. Our approach combines trained security professionals, proactive planning, operational awareness, and service excellence to address the diverse security requirements of modern organizations.",
      subheading: "Comprehensive Private Security Services in Dubai",
      intro: "Every security requirement is different. Our Private Security Services in Dubai are organized across specialized service areas, allowing businesses, property operators, event organizers, and private clients to access security solutions suited to their specific requirements.",
      eyebrow: "OUR SERVICES", cardCta: "explore our service"
    },
    assessment: {
      heading: "Security Solutions Designed Around Your Requirements",
      text: "Effective protection starts with understanding the environment being secured. As a professional Security Agency in Dubai, Irongate Security develops tailored security approaches based on each client’s property, operations, access requirements, and potential vulnerabilities, with a focus on preventive security, professional conduct, vigilance, and discretion.",
      label: "SITE ASSESSMENT"
    },
    testimonials: { eyebrow: "Field reports", heading: "Supporting Businesses, Properties and People", text: "Security is essential across modern business, event, property, and executive environments. Irongate Security provides coordinated, scalable solutions tailored to the nature, scale, and operational requirements of each assignment, rather than relying on a one-size-fits-all approach." },
    images: { background: SITE + "/assets/backgrounds/modern-architecture-glass-skyscrapers-reflecting-sky.jpg", sectors: SITE + "/assets/images/sectors.jpg" },
    cta: { eyebrow: "ARE YOU READY?", heading: "Peace of Mind Starts Now", text: "Choose Irongate Security for proactive, reliable protection with expertise and advanced solutions.", button: "CONTACT NOW" },
    form: { title: "GET A FREE CONSULTATION", subtitle: "GET IN TOUCH", services: ["Manned Guarding", "Corporate Security", "Event Security", "Close Protection Security", "Front of House and Concierge", "Security Bouncers", "Mall and Retail Security", "Irongate Elite Security"] }
  },
  hero: [
    { id: 1, image: SITE + "/assets/images/01-hero-security-guard-dubai.png", caption: "Executive Bodyguard Services", link: "/executive-bodyguard", visible: true },
    { id: 2, image: SITE + "/assets/services/Manned-Security.jpg", caption: "Security Guard Services", link: "/security-guards", visible: true },
    { id: 3, image: SITE + "/assets/images/hotel-lobby-security.png", caption: "Hotel & Hospitality Security", link: "/security-guards/hotel-security", visible: true },
    { id: 4, image: SITE + "/assets/services/airport-security-officer-hand-held-metal-detector.jpg", caption: "Corporate & Commercial Security", link: "/corporate-commercial-security", visible: true },
    { id: 5, image: SITE + "/assets/images/05-warehouse-industrial-security.png", caption: "Warehouse & Industrial Security", link: "/security-guards/industrial-security", visible: true }
  ],
  services: buildServices(),
  assessment: [
    { title: "Property", body: "Buildings and loading bays" },
    { title: "Operations", body: "Deliveries and daily movement" },
    { title: "Access requirements", body: "Gate and barrier control" },
    { title: "Potential vulnerabilities", body: "Open yard and approach road" }
  ],
  group: [
    { id: 1, name: "LEXNIS Services", url: "https://lexnisservices.co.uk/", image: SITE + "/assets/logo/group/lexnis-services.webp", visible: true },
    { id: 2, name: "LEXNIS Risk", url: "https://lexnisrisk.com/", image: SITE + "/assets/logo/group/lexnis-risk.png", visible: true },
    { id: 3, name: "LEXNIS Residential Security", url: "https://lexnisresidentialsecurity.co.uk/", image: SITE + "/assets/logo/group/lexnis-residential-security.png", visible: true },
    { id: 4, name: "Red Row", url: "https://redrowuae.com/", image: SITE + "/assets/logo/group/red-row.png", visible: true },
    { id: 5, name: "SMK", url: "https://sumeemkhan.com/", image: SITE + "/assets/logo/group/smk.png", visible: true },
    { id: 6, name: "LEXNIS Technologies", url: "https://lexnistechnologies.com/", image: SITE + "/assets/logo/group/lexnis-technologies.png", visible: true }
  ],
  testimonials: [
    { id: 1, quote: "Irongate Security handled our event with professionalism, ensuring everything was worry-free.", name: "Mariam Hashmi", role: "Event Manager", visible: true },
    { id: 2, quote: "Their proactive team delivered reliable protection and complete confidence during our conference.", name: "Ahmed Al Mansoori", role: "Corporate Executive", visible: true }
  ],
  faqs: [],
  blog: [
  {
    "id": 1,
    "title": "Safe Gatherings Managing Events Amid Evolving Public Dynamics",
    "slug": "safe-gatherings-managing-events-amid-evolving-public-dynamics",
    "excerpt": "Discover how hospitality-first event security protects high-capacity gatherings in Dubai. Learn strategic crowd management from Irongate Security.",
    "body": "",
    "image": SITE + "/assets/blog/cluster28-07.jpg",
    "status": "published"
  },
  {
    "id": 2,
    "title": "The Ripple Effect: How Economic Pressures are Changing Corporate Risk",
    "slug": "the-ripple-effect-how-economic-pressures-are-changing-corporate-risk",
    "excerpt": "Discover how economic shifts increase commercial property risks in Dubai. Learn strategic asset protection frameworks from Irongate Security.",
    "body": "",
    "image": SITE + "/assets/blog/cluster24-07.jpg",
    "status": "published"
  },
  {
    "id": 3,
    "title": "The Luxury Staycation Boom: Enjoying Holidays at Home with Total Peace of Mind",
    "slug": "the-luxury-staycation-boom-enjoying-holidays-at-home-with-total-peace-of-mind",
    "excerpt": "Irongate Security delivers trusted, professional security solutions in Dubai, combining experienced personnel, proactive protection, and tailored strategies.",
    "body": "",
    "image": SITE + "/assets/blog/cluster22-07.jpg",
    "status": "published"
  },
  {
    "id": 4,
    "title": "Navigating the New Normal: How Social and Economic Shifts are Redefining Public Safety",
    "slug": "navigating-the-new-normal-how-social-and-economic-shifts-are-redefining-public-safety",
    "excerpt": "Discover how economic shifts redefine corporate safety in Dubai. Learn strategic frameworks from Irongate Security to mitigate modern operational risks.",
    "body": "",
    "image": SITE + "/assets/blog/pillar20-7.jpg",
    "status": "published"
  },
  {
    "id": 5,
    "title": "Protecting Corporate Assets and Staff in High-Risk Business Environments",
    "slug": "protecting-corporate-assets-and-staff-in-high-risk-business-environments",
    "excerpt": "Learn how high-value Dubai businesses protect corporate assets, intellectual property, and personnel using advanced guarding models and safety policies.",
    "body": "",
    "image": SITE + "/assets/blog/professional-guard-men-working-together-scaled.jpg",
    "status": "published"
  },
  {
    "id": 6,
    "title": "Controlling Access in Dubai Corporate Headquarters: Practical Approaches",
    "slug": "controlling-access-in-dubai-corporate-headquarters-practical-approaches",
    "excerpt": "Discover practical access control approaches for Dubai corporate headquarters, covering visitor management, employee zoning, and security integration.",
    "body": "",
    "image": SITE + "/assets/blog/closeup-biometric-fingerprint-scanner-use-scaled.jpg",
    "status": "published"
  },
  {
    "id": 7,
    "title": "How to Conduct a Corporate Security Risk Assessment for Your Dubai Office",
    "slug": "how-to-conduct-a-corporate-security-risk-assessment-for-your-dubai-office",
    "excerpt": "A step-by-step guide to conducting a corporate security risk assessment for Dubai offices. Learn to analyze vulnerabilities, access policies, and threats.",
    "body": "",
    "image": SITE + "/assets/blog/security-guard-workspace-1-1.jpg",
    "status": "published"
  },
  {
    "id": 8,
    "title": "Corporate Security in Dubai: Building a Protection Strategy That Works",
    "slug": "corporate-security-in-dubai-building-a-protection-strategy-that-works",
    "excerpt": "Learn how to build an effective corporate security strategy in Dubai with practical measures to protect people, assets, operations, and business continuity.",
    "body": "",
    "image": SITE + "/assets/blog/singapore-cityscape-scaled.jpg",
    "status": "published"
  },
  {
    "id": 9,
    "title": "Day vs Night Guard Deployments: How Security Needs Change After Hours",
    "slug": "day-vs-night-guard-deployments-how-security-needs-change-after-hours",
    "excerpt": "Learn how security risks, guard duties, and staffing needs change between day and night shifts in Dubai for effective 24/7 coverage.",
    "body": "",
    "image": SITE + "/assets/blog/360_F_316316146_vmegPsIV5VADSd3vuyNOmLSJPbcGeijQ-1.jpg",
    "status": "published"
  },
  {
    "id": 10,
    "title": "What Manned Security Guards Are Responsible for on a Dubai Construction Site",
    "slug": "what-manned-security-guards-are-responsible-for-on-a-dubai-construction-site",
    "excerpt": "Learn what manned security guards do on Dubai construction sites, from perimeter control and access management to equipment protection.",
    "body": "",
    "image": SITE + "/assets/blog/360_F_874088994_v8g7g3U2eFclzAXsppkdXE6Y4s8z0tzv-1.jpg",
    "status": "published"
  }
],
  about: {
    heading: "Welcome to Irongate Security",
    p1: "IRONGATE SECURITY is a fully licensed security company in the UAE, dedicated to safeguarding people, property, and businesses with professionalism and discretion. Our portfolio of services covers industrial and residential security, corporate offices, shopping malls, communities, and hospitality venues. From event and VIP security to executive protection, lifeguarding, CCTV operations, visitor management, patrols, and traffic control, we deliver comprehensive solutions tailored to diverse needs.",
    p2: "Led by seasoned operational managers, our team brings extensive expertise from military and security backgrounds, supported by professionals from multiple nationalities. This blend of experience, training, and cultural understanding allows us to provide reliable protection across Dubai and the wider UAE.",
    button: "CONTACT NOW",
    tabs: ["WHO ARE WE?", "OUR MISSION", "OUR VISION"],
    who: "At Iron Gate Security, we go beyond the basics of deterrence, detection, and reporting. Our approach focuses on prevention, preparedness, and client confidence, ensuring every assignment is managed with precision and integrity. By maintaining superior service standards and competitive pricing, we have positioned ourselves as the next generation of contract security providers in the UAE.",
    images: { hallway: SITE + "/assets/images/about-hallway.jpg", executives: SITE + "/assets/images/about-executives.jpg" },
    mission: "",
    vision: "",
    extra: "While security remains our core strength, our solutions extend further. We also provide cleaning and facility management services, offering clients a holistic, integrated approach to safeguarding and maintaining their assets. This combination of protection and management support sets us apart, making Iron Gate Security a trusted partner for businesses and communities alike."
  },
  contactPage: {
    image: SITE + "/assets/images/contact-us.jpeg",
    heading: "Let’s Secure Your Future!",
    text: "We will create a customised programme to keep your organisation protected during any crisis. Simply fill out the form below and our team will get in touch, or call, email or visit our office."
  },
  settings: {
    title: "Private Security Services Company in Dubai - Irongate Security",
    tagline: "Dedicated To Safety And Security",
    description: "",
    summary: "",
    email: "info@irongatesecurity.ae",
    phone: "+971 54 234 0311",
    phoneHref: "tel:971542340311",
    whatsapp: "https://wa.me/971542340311",
    address: ["206-29 Floor 2nd, AB Plaza 8", "Al Mamzar", "Dubai"],
    mapUrl: "https://maps.app.goo.gl/q7MFH4WHWGajy6Dx5?g_st=iwb",
    brochure: "/downloads/Irongate-Company-Profile.pdf",
    footer: "© 2026 Irongate Security - All Rights Reserved",
    poweredBy: "Site powered by LEXNIS Technologies.",
    logoWhite: SITE + "/assets/logo/irongate-logo-white.png", logoDark: SITE + "/assets/logo/irongate-logo.png", logoMark: SITE + "/assets/logo/irongate-mark.png", poweredByLogo: SITE + "/assets/logo/powered-by-lexnis.png",
    notifyTo: "info@irongatesecurity.ae",
    social: [
      { label: "LinkedIn", url: "https://www.linkedin.com/company/irongate-security-services/" },
      { label: "Facebook", url: "https://web.facebook.com/IrongateSecurityServices" },
      { label: "Instagram", url: "https://www.instagram.com/IrongateSecurityServices" },
      { label: "TikTok", url: "https://www.tiktok.com/@irongate786" }
    ]
  },
  audit: [],
});
