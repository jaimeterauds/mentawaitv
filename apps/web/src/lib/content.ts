import fs from "node:fs";
import path from "node:path";
import { defaultLocale, type Locale } from "./i18n";

// Decap CMS i18n "single_file" structure: each JSON file holds one object per locale.
type Localised<T> = Partial<Record<Locale, T>>;

const contentRoot = path.join(process.cwd(), "src", "content");

function readJson<T>(relative: string): T {
  return JSON.parse(fs.readFileSync(path.join(contentRoot, relative), "utf8")) as T;
}

function pick<T>(data: Localised<T>, locale: Locale): T {
  const fallback = data[defaultLocale] as T;
  const localised = data[locale];
  // Fields marked "i18n: duplicate" in Decap may be absent from non-default locales.
  return localised ? ({ ...fallback, ...localised } as T) : fallback;
}

export type Link = { label: string; href: string };

export type Block =
  | { type: "pilot" }
  | { type: "hero"; eyebrow?: string; title: string; body?: string; media?: string; poster?: string; posterCaption?: string; ctaLabel?: string; ctaHref?: string }
  | { type: "intro"; eyebrow?: string; title: string; body: string }
  | { type: "cards"; id?: string; eyebrow?: string; title: string; body?: string; items: { title: string; body: string; href?: string; tag?: string }[] }
  | { type: "split"; eyebrow?: string; title: string; body: string; image?: string; imageAlt?: string; linkLabel?: string; href?: string }
  | { type: "timeline"; eyebrow?: string; title: string; body?: string; items: { label: string; title: string; body: string }[] }
  | { type: "stats"; eyebrow?: string; title?: string; items: { value: string; label: string }[] }
  | { type: "strands"; eyebrow?: string; title: string; body?: string }
  | { type: "film"; eyebrow?: string; title: string; body?: string; media?: string; poster?: string; captions?: string }
  | { type: "cta"; title: string; body?: string; linkLabel: string; href: string };

export type Page = {
  slug: string;
  order: number;
  showInNav: boolean;
  navLabel: string;
  title: string;
  description: string;
  blocks: Block[];
};

export type Strand = {
  slug: string;
  order: number;
  title: string;
  tagline: string;
  description: string;
  status: string;
  formats: string[];
  partners?: string[];
  blocks: Block[];
};

export type Site = {
  siteName: string;
  siteUrl: string;
  tagline: string;
  description: string;
  disclaimer: string;
  contactEmail: string;
  family: Link[];
  footerGroups: { title: string; links: Link[] }[];
  ui: Record<string, string>;
};

export function getSite(locale: Locale): Site {
  return pick(readJson<Localised<Site>>("site.json"), locale);
}

function listSlugs(dir: string): string[] {
  return fs
    .readdirSync(path.join(contentRoot, dir))
    .filter((file) => file.endsWith(".json"))
    .map((file) => file.replace(/\.json$/, ""));
}

export function getPage(slug: string, locale: Locale): Page | null {
  if (!listSlugs("pages").includes(slug)) return null;
  return { ...pick(readJson<Localised<Page>>(`pages/${slug}.json`), locale), slug };
}

export function getPages(locale: Locale): Page[] {
  return listSlugs("pages")
    .map((slug) => getPage(slug, locale) as Page)
    .sort((a, b) => a.order - b.order);
}

export function getStrand(slug: string, locale: Locale): Strand | null {
  if (!listSlugs("strands").includes(slug)) return null;
  return { ...pick(readJson<Localised<Strand>>(`strands/${slug}.json`), locale), slug };
}

export function getStrands(locale: Locale): Strand[] {
  return listSlugs("strands")
    .map((slug) => getStrand(slug, locale) as Strand)
    .sort((a, b) => a.order - b.order);
}

export const pageSlugs = () => listSlugs("pages").filter((slug) => slug !== "home");
export const strandSlugs = () => listSlugs("strands");
