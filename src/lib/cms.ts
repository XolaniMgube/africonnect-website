import type { Article, Block, Deliverable, Project, ServiceId, TeamMember } from "./content";

/**
 * Portfolio, team and articles, managed in Connect Admin and read from its
 * Supabase database. The key is the publishable one: the database only
 * returns content that is live and switched on for a website.
 *
 * Order comes from Connect Admin (Websites page), per website.
 */

const SITE = "africonnect";
const REVALIDATE_SECONDS = 60;

/* ----------------------------- Database rows ----------------------------- */

interface ProjectRow {
  id: string;
  slug: string;
  name: string;
  service: ServiceId;
  category: string;
  label: string;
  project_year: number;
  completed_on: string | null;
  blurb: string;
  summary: string;
  project_url: string | null;
  scope: string[];
  also_delivered: Deliverable[];
  featured: boolean;
  image_path: string | null;
  image_storage_path: string | null;
  image_alt: string | null;
}

interface MemberRow {
  id: string;
  full_name: string;
  job_title: string;
  short_bio: string;
  bio: string;
  photo_storage_path: string | null;
  photo_alt: string | null;
}

type BlockRow =
  | { t: "p"; text: string }
  | { t: "h"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "quote"; text: string; cite: string }
  | { t: "img"; path: string; caption: string };

interface ArticleRow {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author_name: string;
  author_title: string;
  published_on: string;
  body: BlockRow[];
  image_storage_path: string | null;
  image_alt: string | null;
}

/* -------------------------------- Reading -------------------------------- */

function env() {
  const url = process.env.CONTENT_SUPABASE_URL;
  const key = process.env.CONTENT_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("Set CONTENT_SUPABASE_URL and CONTENT_SUPABASE_PUBLISHABLE_KEY.");
  return { url, key };
}

async function read<T>(table: string, query: Record<string, string>): Promise<T[]> {
  const { url, key } = env();
  const response = await fetch(`${url}/rest/v1/${table}?${new URLSearchParams(query)}`, {
    headers: { apikey: key },
    next: { revalidate: REVALIDATE_SECONDS },
  });
  // Throwing keeps the last good page online instead of replacing it with an empty one.
  if (!response.ok) throw new Error(`Reading ${table} failed: ${response.status}`);
  return (await response.json()) as T[];
}

/** Items switched on for this website, in the order set in Connect Admin. */
async function placed<T extends { id: string }>(
  section: "portfolio" | "team" | "articles",
  table: string,
  columns: string,
): Promise<T[]> {
  const placements = await read<{ item_id: string }>("content_placements", {
    select: "item_id",
    site: `eq.${SITE}`,
    section: `eq.${section}`,
    visible: "is.true",
    order: "position,created_at",
  });
  if (placements.length === 0) return [];
  const rows = await read<T>(table, {
    select: columns,
    id: `in.(${placements.map((placement) => placement.item_id).join(",")})`,
  });
  const byId = new Map(rows.map((row) => [row.id, row]));
  return placements.flatMap(({ item_id }) => byId.get(item_id) ?? []);
}

/** Public URL of an image uploaded in Connect Admin. */
function uploaded(path: string | null): string | undefined {
  return path ? `${env().url}/storage/v1/object/public/content-images/${path}` : undefined;
}

/* ------------------------------- Portfolio ------------------------------- */

function toProject(row: ProjectRow): Project {
  return {
    name: row.name,
    slug: row.slug,
    service: row.service,
    cat: row.category,
    label: row.label,
    // An uploaded image wins; older projects use the image in /public.
    image: uploaded(row.image_storage_path) ?? row.image_path ?? undefined,
    imageAlt: row.image_alt || row.name,
    year: String(row.project_year),
    completedOn: row.completed_on,
    blurb: row.blurb,
    url: row.project_url ?? undefined,
    summary: row.summary,
    scope: row.scope,
    // Each project stands alone for now: `also_delivered` (other work for the
    // same client) is not shown. Add that work as its own project instead.
    featured: row.featured,
  };
}

/** Portfolio projects shown on this website, in Connect Admin order. */
export async function getProjects(): Promise<Project[]> {
  const rows = await placed<ProjectRow>(
    "portfolio",
    "portfolio_projects",
    "id,slug,name,service,category,label,project_year,completed_on,blurb,summary,project_url,scope,also_delivered,featured,image_path,image_storage_path,image_alt",
  );
  return rows.map(toProject);
}

/* --------------------------------- Team --------------------------------- */

// Placeholder backgrounds for members without a photo. Full class names so
// Tailwind keeps them.
const TEAM_GRADIENTS = [
  "from-[#5E7327] to-[#8FC93A]",
  "from-[#1A1C1F] to-[#34373B]",
  "from-[#34373B] to-[#4a4e54]",
  "from-[#8FC93A] to-[#A3D955]",
  "from-[#3B9FE0] to-[#2c6fa0]",
];

/** Team members shown on this website, in Connect Admin order. */
export async function getTeam(): Promise<TeamMember[]> {
  const rows = await placed<MemberRow>(
    "team",
    "team_members",
    "id,full_name,job_title,short_bio,bio,photo_storage_path,photo_alt",
  );
  return rows.map((row, index) => ({
    name: row.full_name,
    role: row.job_title,
    bio: row.short_bio || row.bio,
    grad: TEAM_GRADIENTS[index % TEAM_GRADIENTS.length],
    photo: uploaded(row.photo_storage_path) ?? null,
    photoAlt: row.photo_alt || `Portrait of ${row.full_name}`,
  }));
}

/* ------------------------------- Articles ------------------------------- */

const CATEGORY_GRADIENTS: Record<string, string> = {
  Web: "from-[#3B9FE0] via-[#2c6fa0] to-[#1A1C1F]",
  Branding: "from-[#8FC93A] via-[#5E7327] to-[#1A1C1F]",
  Print: "from-[#D97B3F] via-[#A3D955] to-[#3B9FE0]",
  Consulting: "from-[#34373B] via-[#4a4e54] to-[#8FC93A]",
};
const DEFAULT_GRADIENT = "from-[#34373B] via-[#4a4e54] to-[#1A1C1F]";

function words(block: BlockRow): string {
  if (block.t === "ul") return block.items.join(" ");
  if (block.t === "img") return block.caption;
  return block.text;
}

function toBlock(block: BlockRow): Block {
  if (block.t !== "img") return block;
  return { t: "img", src: uploaded(block.path) ?? "", caption: block.caption };
}

function toArticle(row: ArticleRow): Article {
  const count = row.body.map(words).join(" ").split(/\s+/).filter(Boolean).length;
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    category: row.category,
    author: row.author_name || undefined,
    authorTitle: row.author_title || undefined,
    image: uploaded(row.image_storage_path),
    imageAlt: row.image_alt || row.title,
    readTime: `${Math.max(1, Math.round(count / 200))} min read`,
    date: row.published_on,
    grad: CATEGORY_GRADIENTS[row.category] ?? DEFAULT_GRADIENT,
    body: row.body.map(toBlock),
  };
}

/** Articles shown on this website, in Connect Admin order. */
export async function getArticles(): Promise<Article[]> {
  const rows = await placed<ArticleRow>(
    "articles",
    "articles",
    "id,slug,title,excerpt,category,author_name,author_title,published_on,body,image_storage_path,image_alt",
  );
  return rows.map(toArticle);
}

/**
 * Articles newest first, for listing on the website. Connect Admin order
 * still picks the featured article; it does not affect this list.
 * Articles published on the same day keep their Connect Admin order.
 */
export function byDate(articles: Article[]): Article[] {
  return [...articles].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}

/** An article's number by publish date: the first one published is 1. */
export function articleNumber(newestFirst: Article[], slug: string): number {
  return newestFirst.length - newestFirst.findIndex((a) => a.slug === slug);
}
