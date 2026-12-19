import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Blocks } from "@/components/Blocks";
import { HomeJourney } from "@/components/HomeJourney";
import { getPage, getSite, getStrands } from "@/lib/content";
import { isLocale } from "@/lib/i18n";
import { alternates } from "@/lib/meta";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const page = getPage("home", locale);
  return { description: page?.description, alternates: alternates(locale) };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const page = getPage("home", locale);
  if (!page) notFound();
  const hero = page.blocks.find((block) => block.type === "hero");
  return (
    <>
      <HomeJourney locale={locale} eyebrow={hero?.eyebrow} title={hero?.title ?? page.title} description={hero?.body ?? page.description} />
      <Blocks blocks={page.blocks.filter((block) => block !== hero)} locale={locale} site={getSite(locale)} strands={getStrands(locale)} />
    </>
  );
}
