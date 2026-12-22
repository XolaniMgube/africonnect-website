export const SERVICES = [
  {
    num: "01",
    name: "Build",
    blurb: "Websites and digital products that work as hard as you do.",
    tags: [
      "Business websites",
      "E-commerce stores",
      "Portfolio sites",
      "Web apps & systems",
    ],
  },
  {
    num: "02",
    name: "Brand",
    blurb: "A consistent look, everywhere people see you — on screen and in print.",
    tags: [
      "Logo & identity",
      "Social media design",
      "Flyers & banners",
      "T-shirts & branding",
    ],
  },
  {
    num: "03",
    name: "Run",
    blurb: "The behind-the-scenes work that keeps your business trading.",
    tags: [
      "Domains & hosting",
      "Business email",
      "Company reg & SARS",
      "IT support",
    ],
  },
];

export const PROCESS = [
  {
    n: "01 — DISCOVER",
    title: "Understand the problem",
    body: "We learn how the business works, where it is getting stuck and what a successful result needs to change.",
  },
  {
    n: "02 — DESIGN",
    title: "Plan the right solution",
    body: "We map the experience, technical approach and delivery plan before committing time to the full build.",
  },
  {
    n: "03 — BUILD",
    title: "Build, test & launch",
    body: "We deliver in clear stages, test across real devices and launch only when the important journeys work properly.",
  },
  {
    n: "04 — SUPPORT",
    title: "Support & improve",
    body: "After launch, we stay available for maintenance, support and the improvements that come with real-world use.",
  },
];

export const WORK = [
  { name: "ToolsIT Digital", cat: "Website", label: "ToolsIT", bg: "from-[#3A3A3A] to-[#23262A]" },
  { name: "Zimazisa Construction", cat: "Website", label: "ZIMAZISA", bg: "from-[#5E7327] to-[#8FC93A]" },
  { name: "Zulu Security Force", cat: "Brand · Design", label: "ZULU", bg: "from-[#1A1C1F] to-[#34373B]" },
  { name: "Okuhle Khaya Projects", cat: "Brand · Web", label: "OKUHLE", bg: "from-[#8FC93A] to-[#A3D955]" },
  { name: "CubeNotes Saturday School", cat: "Print · Design", label: "CUBENOTES", bg: "from-[#2c3e2a] to-[#5E7327]" },
  { name: "Tablets SA", cat: "Website", label: "TABLETS", bg: "from-[#34373B] to-[#4a4e54]" },
];

/* -------------------------------------------------------------------------- */
/*  CLIENT PORTAL (demo data)                                                  */
/*  This powers a front-end demo of the portal. To make it real, replace this  */
/*  with data from your backend + auth (see note in components/Portal.tsx).     */
/* -------------------------------------------------------------------------- */

export type Milestone = {
  title: string;
  state: "done" | "active" | "todo";
  date: string;
};
export type PortalProject = {
  id: string;
  name: string;
  type: string;
  status: "In progress" | "In review" | "Complete";
  progress: number;
  due: string;
  milestones: Milestone[];
  files: { name: string; format: string; size: string }[];
  invoices: {
    no: string;
    desc: string;
    amount: string;
    status: "Paid" | "Due" | "Overdue";
    date: string;
  }[];
  messages: { from: "team" | "you"; name: string; text: string; time: string }[];
};

export const PORTAL = {
  client: { name: "Lerato Dube", company: "Dube Holdings (Pty) Ltd" },
  projects: [
    {
      id: "web-2026",
      name: "Company Website",
      type: "Websites & E-commerce",
      status: "In progress",
      progress: 65,
      due: "2026-07-10",
      milestones: [
        { title: "Brief & discovery", state: "done", date: "12 May" },
        { title: "Design & approval", state: "done", date: "26 May" },
        { title: "Build & content", state: "active", date: "In progress" },
        { title: "Testing & review", state: "todo", date: "Due 4 Jul" },
        { title: "Launch & handover", state: "todo", date: "Due 10 Jul" },
      ],
      files: [
        { name: "Homepage design v2", format: "PDF", size: "2.4 MB" },
        { name: "Sitemap & content plan", format: "DOCX", size: "180 KB" },
        { name: "Brand assets pack", format: "ZIP", size: "14 MB" },
      ],
      invoices: [
        { no: "INV-1042", desc: "Deposit (50%)", amount: "R4 500", status: "Paid", date: "12 May" },
        { no: "INV-1058", desc: "Balance on launch", amount: "R4 500", status: "Due", date: "10 Jul" },
      ],
      messages: [
        { from: "team", name: "Thabo", text: "Hi Lerato — the homepage build is underway. Could you send through the team photos when you have a moment?", time: "Mon 09:14" },
        { from: "you", name: "You", text: "Great progress! I'll get the photos to you by Wednesday.", time: "Mon 11:02" },
        { from: "team", name: "Thabo", text: "Perfect, thank you. We're on track for the 10 July launch.", time: "Mon 11:20" },
      ],
    },
    {
      id: "brand-2026",
      name: "Brand Identity Kit",
      type: "Brand & Design",
      status: "Complete",
      progress: 100,
      due: "2026-04-18",
      milestones: [
        { title: "Brief & discovery", state: "done", date: "20 Mar" },
        { title: "Concepts presented", state: "done", date: "29 Mar" },
        { title: "Revisions", state: "done", date: "8 Apr" },
        { title: "Final delivery", state: "done", date: "18 Apr" },
      ],
      files: [
        { name: "Logo suite (all formats)", format: "ZIP", size: "9 MB" },
        { name: "Brand guidelines", format: "PDF", size: "3.1 MB" },
        { name: "Social media templates", format: "ZIP", size: "22 MB" },
      ],
      invoices: [
        { no: "INV-0997", desc: "Brand identity kit", amount: "R3 500", status: "Paid", date: "20 Mar" },
      ],
      messages: [
        { from: "team", name: "Naledi", text: "Your final brand kit is delivered and in your files. It's been a pleasure!", time: "18 Apr 14:30" },
        { from: "you", name: "You", text: "Absolutely love it. Thank you so much, team!", time: "18 Apr 15:05" },
      ],
    },
  ] as PortalProject[],
};

/* -------------------------------------------------------------------------- */
/*  RESOURCE HUB / BLOG                                                        */
/*  Placeholder articles & downloads. Bodies are plain blocks so you can edit  */
/*  copy without touching markup. Point `downloads[].href` at real files.      */
/* -------------------------------------------------------------------------- */

export type Block =
  | { t: "p"; text: string }
  | { t: "h"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "quote"; text: string; cite: string }
  | { t: "img"; src: string; caption: string };

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author?: string;
  authorTitle?: string;
  image?: string;
  imageAlt?: string;
  readTime: string;
  date: string;
  grad: string;
  body: Block[];
};

export const DOWNLOADS = [
  {
    title: "Business plan template",
    desc: "A fill-in-the-blanks plan with the sections funders expect, plus a simple financials tab.",
    format: "DOCX",
    href: "#",
  },
  {
    title: "Logo brief checklist",
    desc: "Answer these questions before any designer starts and you'll get a logo you actually love.",
    format: "PDF",
    href: "#",
  },
  {
    title: "Brand guidelines starter",
    desc: "A one-page template to lock down your colours, fonts and logo rules.",
    format: "PDF",
    href: "#",
  },
  {
    title: "Website launch checklist",
    desc: "Everything to tick off before you put your new site live — so nothing embarrassing slips through.",
    format: "PDF",
    href: "#",
  },
];

/* -------------------------------------------------------------------------- */
/*  PORTFOLIO PAGE                                                             */
/*  `service` links a project to a SERVICE_GROUPS id, which drives the filter  */
/*  toggles; `cat` is the descriptive label shown on the card. Swap in real    */
/*  client names, years and outcomes as you go.                                */
/* -------------------------------------------------------------------------- */

export type Project = {
  name: string;
  slug: string;
  service: ServiceId;
  cat: string;
  label: string;
  bg?: string;
  image?: string;
  imageAlt?: string;
  year: string;
  blurb: string;
  // Live site — only set when the project is a website we can link out to.
  // Swap the placeholder URLs below for the real client domains as they go live.
  url?: string;
  // Longer story + deliverables shown on the /portfolio/[slug] detail page.
  summary: string;
  scope: string[];
  // Other work done for the same client. The top-level service/cat/image are
  // the lead piece (shown on "All work"); these let the client also appear
  // under each extra service, with the image that fits that filter.
  alsoDelivered?: Deliverable[];
  // Set by Connect Admin.
  featured?: boolean;
  completedOn?: string | null;
};

export type Deliverable = {
  service: ServiceId;
  cat: string;
  image: string;
  imageAlt: string;
};

// Every piece of work for a project, in SERVICE_GROUPS order (brand first),
// which is also the order the work is usually built up in.
export const deliverablesOf = (project: Project): Deliverable[] =>
  [
    {
      service: project.service,
      cat: project.cat,
      image: project.image ?? "",
      imageAlt: project.imageAlt ?? "",
    },
    ...(project.alsoDelivered ?? []),
  ].sort(
    (a, b) =>
      SERVICE_GROUPS.findIndex((group) => group.id === a.service) -
      SERVICE_GROUPS.findIndex((group) => group.id === b.service),
  );

// The live address, used for links people share.
export const SITE_URL = "https://www.africonnectsolutions.co.za";

export const CONTACT = {
  address: "20978 Mercury Street, Vosloorus, Boksburg, 1475",
  phone: "+27 69 796 1882",
  email: "info@africonnectsolutions.co.za",
  hours:
    "Weekdays: 07:30 – 17:30 · Saturday: 08:00 – 15:00 · Sunday: 09:00 – 14:00",
};

export const SOCIAL_LINKS = [
  {
    platform: "Facebook",
    href: "https://www.facebook.com/p/AfriConnect-100064153149967/",
  },
  { platform: "Instagram", href: "https://www.instagram.com/afri_connect/" },
  {
    platform: "TikTok",
    href: "https://www.tiktok.com/@africonnectsolutions",
  },
] as const;

/* -------------------------------------------------------------------------- */
/*  ABOUT PAGE                                                                 */
/*  Placeholder copy — swap the real details (names, reg numbers, etc.) here.  */
/* -------------------------------------------------------------------------- */

export const ABOUT = {
  image: "/about-office.png" as string | null,
  imageAlt:
    "The AfriConnect front desk in the Vosloorus office, with a heat press, printer and branded product shelf",
  // short narrative shown in the "who we are" block
  story: [
    "AfriConnect was founded in 2020 in Vosloorus to solve a problem too many small businesses face: being passed from one supplier to the next — one for the logo, another for the website, a third for printing, and someone else for IT. No single partner was accountable for the whole picture.",
    "So we built the team we felt was missing. Designers, developers, print specialists and business advisors working under one roof — aligned, communicating, and moving in the same direction. One brief, one team, one point of contact.",
    "Today, we support businesses across brand, print, web and day-to-day systems. We remain local, hands-on and personally invested in every client we serve.",
  ],
  mission:
    "To be a partner in your business growth and success by implementing our best expertise and creative solutions, using our smart digital tools, creating value for your brand.",
  vision:
    "To be everyone's one stop business solution centre, be recognized as one of the top creative and printing agency in South Africa by providing the best creative ideas for business and and individual brands.",
};

export const STATS = [
  { n: "2020", l: "Founded in Vosloorus" },
  { n: "4", l: "Connected disciplines" },
  { n: "20+", l: "Specialist services" },
  { n: "100%", l: "Black-owned business" },
];

export const VALUES = [
  {
    title: "One team, one roof",
    body: "Brand, web, print and IT in the same building — no finger-pointing, no gaps between suppliers.",
  },
  {
    title: "Honest pricing, no jargon",
    body: "We quote in plain language and stick to it. You always know what you're paying for and why.",
  },
  {
    title: "Partnership over projects",
    body: "We're not here for a once-off. We stay on after launch so the work keeps delivering for you.",
  },
  {
    title: "Local and proud",
    body: "Born in Vosloorus, serving Gauteng. We understand the businesses we work with because we are one.",
  },
  {
    title: "Quality, every time",
    body: "From a R200 flyer to a custom system, the same standard applies. If it carries your name, it has to be right.",
  },
  {
    title: "Built to last",
    body: "We build things properly so they hold up — sites that scale, brands that stay consistent, systems that don't break.",
  },
];

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  grad: string;
  photo: string | null;
  photoAlt: string;
  photoLayout?: "cover" | "inset" | "portrait";
};

// Company profile — formal facts for the "corporate" panel. Swap the
// placeholder values (reg number, B-BBEE level, director) for the real ones.
export const COMPANY_PROFILE = [
  { k: "Registered name", v: "AfriConnect Solutions (Pty) Ltd" },
  { k: "Trading as", v: "AfriConnect" },
  { k: "Founded", v: "2020" },
  { k: "Registration no.", v: "2018/000000/07" },
  { k: "Director", v: "Sipho Khumalo" },
  { k: "Head office", v: "Vosloorus, Boksburg, Gauteng" },
  { k: "B-BBEE status", v: "Level 1 — 100% Black-owned" },
  { k: "Industries served", v: "Retail, construction, security, education, professional services" },
];

/* -------------------------------------------------------------------------- */
/*  SERVICES PAGE                                                              */
/*  Everything we offer, grouped into four divisions. Prices are indicative    */
/*  placeholders in ZAR — adjust `price` values to your real rate card.        */
/* -------------------------------------------------------------------------- */

export type ServiceItem = { name: string; desc: string; price: string };
export type ServiceId = "brand" | "print" | "websites" | "business";
export type ServiceGroup = {
  id: ServiceId;
  num: string;
  name: string;
  tagline: string;
  accent: "lime" | "orange" | "brand" | "char";
  items: ServiceItem[];
};

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: "brand",
    num: "01",
    name: "Brand & Design",
    tagline:
      "A clear, distinctive identity carried consistently across every customer touchpoint.",
    accent: "lime",
    items: [
      {
        name: "Logo & brand identity",
        desc: "A distinctive logo built around your business, with the files you need for every use.",
        price: "R1 500 – R5 000",
      },
      {
        name: "Brand identity kit",
        desc: "Logo, colour palette, fonts and usage guide so everything stays consistent.",
        price: "R3 500 – R8 500",
      },
      {
        name: "Graphic design",
        desc: "Professional creative for adverts, promotions, documents and everyday business communication.",
        price: "R450 – R2 500",
      },
      {
        name: "Social media design",
        desc: "On-brand templates and monthly post packs that keep your digital presence sharp.",
        price: "R1 800 – R6 000/mo",
      },
      {
        name: "Company profiles & presentations",
        desc: "Polished documents that explain your business, capabilities and offer professionally.",
        price: "R1 200 – R4 500",
      },
      {
        name: "Campaign creative",
        desc: "A connected visual direction for promotions, launches, events and seasonal campaigns.",
        price: "R850 – R5 000",
      },
    ],
  },
  {
    id: "print",
    num: "02",
    name: "Print & Signage",
    tagline:
      "Everyday print, branded products and large-format visibility — produced end to end.",
    accent: "orange",
    items: [
      {
        name: "Business cards & stationery",
        desc: "Business cards, letterheads, invoice books and other essentials designed and printed.",
        price: "R350 – R2 500",
      },
      {
        name: "Flyers, posters & brochures",
        desc: "Marketing material for campaigns, events, menus, promotions and company information.",
        price: "R450 – R4 500",
      },
      {
        name: "T-shirt & apparel printing",
        desc: "Branded staff uniforms, event clothing and workwear produced in the quantity you need.",
        price: "R120 – R450 each",
      },
      {
        name: "Vehicle branding & wraps",
        desc: "Partial decals, vehicle graphics and full wraps that turn every trip into advertising.",
        price: "R2 500 – R18 000",
      },
      {
        name: "Banners & pull-ups",
        desc: "Pull-up banners, PVC banners, flags and backdrops for events and storefronts.",
        price: "R650 – R4 500",
      },
      {
        name: "Signage & large-format printing",
        desc: "Shopfront signs, boards, window graphics, posters and exhibition graphics at scale.",
        price: "R1 500 – R25 000",
      },
    ],
  },
  {
    id: "websites",
    num: "03",
    name: "Websites & E-commerce",
    tagline:
      "Professional websites and online stores designed to build trust and generate business.",
    accent: "brand",
    items: [
      {
        name: "Landing pages",
        desc: "Focused pages for campaigns, promotions, lead generation and product launches.",
        price: "R2 500 – R8 000",
      },
      {
        name: "Business website",
        desc: "A fast, mobile-friendly website that explains your offer and brings in enquiries.",
        price: "R4 500 – R15 000",
      },
      {
        name: "E-commerce store",
        desc: "Sell online with product management, secure payments and delivery options built in.",
        price: "R9 000 – R35 000",
      },
      {
        name: "Dashboards",
        desc: "Custom dashboards that bring your business data together in one place.",
        price: "R4 500 – R20 000",
      },
      {
        name: "e-Portals",
        desc: "Central digital space where users can securely access documents, business tools anytime",
        price: "R1 200 – R4 500/yr",
      },
      {
        name: "Website care & maintenance",
        desc: "Content updates, security, backups and ongoing improvements after launch.",
        price: "R650 – R2 500/mo",
      },
    ],
  },
  {
    id: "business",
    num: "04",
    name: "Business & Systems",
    tagline:
      "Operational tools, registrations and business support that help your company run properly.",
    accent: "char",
    items: [
      {
        name: "Business Profiles",
        desc: "Professional company profiles and supplier documents that make your business look credible.",
        price: "R15 000 – R60 000",
      },
      // {
      //   name: "Portals & web applications",
      //   desc: "Secure customer portals and purpose-built applications for business-critical processes.",
      //   price: "R25 000 – R100 000",
      // },
      // {
      //   name: "Booking & workflow tools",
      //   desc: "Practical systems that reduce repetitive admin and keep work moving between people.",
      //   price: "R12 000 – R50 000",
      // },
      {
        name: "Company registration (CIPC)",
        desc: "Register your (Pty) Ltd, including name reservation and share certificates.",
        price: "R850 – R1 500",
      },
      {
        name: "Business plans & proposals",
        desc: "Funding-ready business plans, financial projections and professional tender proposals.",
        price: "R2 500 – R10 000",
      },
      {
        name: "Tax, SARS & B-BBEE compliance",
        desc: "Essential registrations, affidavits and guidance to help you trade compliantly.",
        price: "R750 – R3 500",
      },
    ],
  },
];

// Choices under "What do you need?" in the enquiry form.
export const ENQUIRY_SERVICES = [...SERVICE_GROUPS.map((group) => group.name), "Not sure / a mix"];

// Optional starter bundles shown below the catalogue. Prices are placeholders.
export const BUNDLES = [
  {
    name: "Startup Launch",
    price: "R4 999",
    blurb: "Everything you need to open your doors and look the part from day one.",
    includes: [
      "Logo & basic brand kit",
      "100 business cards",
      "One-page website",
      "Business email setup",
    ],
    featured: false,
  },
  {
    name: "Growth",
    price: "R12 999",
    blurb: "Step up your presence with a full brand and a site built to convert.",
    includes: [
      "Full brand identity kit",
      "5-page business website",
      "Social media template pack",
      "Hosting & domain (1 year)",
    ],
    featured: true,
  },
  {
    name: "Online Store",
    price: "R18 999",
    blurb: "Start selling online with everything set up and ready to take orders.",
    includes: [
      "Brand identity kit",
      "E-commerce store (up to 50 products)",
      "Payment & delivery setup",
      "Hosting & domain (1 year)",
    ],
    featured: false,
  },
];
