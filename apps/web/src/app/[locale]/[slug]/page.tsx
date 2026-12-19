import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorialPage } from "@/components/EditorialPage";
import { getPage, getSite, getStrands, pageSlugs } from "@/lib/content";
import { isLocale, locales } from "@/lib/i18n";
import { alternates } from "@/lib/meta";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => pageSlugs().map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const page = getPage(slug, locale);
  return page ? { title: page.title, description: page.description, alternates: alternates(locale, slug) } : {};
}

export default async function ContentPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || slug === "home") notFound();
  const page = getPage(slug, locale);
  if (!page) notFound();
  return <EditorialPage page={page} locale={locale} site={getSite(locale)} strands={getStrands(locale)} />;
}
