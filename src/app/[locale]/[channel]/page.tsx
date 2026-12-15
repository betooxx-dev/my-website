import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import ChannelPage from "@/components/features/channels/ChannelPage";
import { channels } from "@/config/channels";
import { siteProfile } from "@/config/site-profile";
import { env } from "@/env";
import { localizedPath } from "@/i18n/paths";
import { type Locale, locales } from "@/i18n/routing";

type Props = { params: Promise<{ locale: Locale; channel: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    channels.map(({ slug }) => ({ locale, channel: slug })),
  );
}

function findChannel(slug: string) {
  return channels.find((entry) => entry.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, channel } = await params;
  const { name, copy, image, category } = findChannel(channel);
  const t = await getTranslations({ locale, namespace: "channels" });
  const title = `${name} — ${t(`projects.${copy}.subtitle`)}`;
  const description = t(`projects.${copy}.seo`);
  const url = (language: Locale) =>
    env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "") +
    localizedPath(language, `/${channel}`);
  const images = image ? [{ url: image, alt: name }] : undefined;
  return {
    title,
    description,
    category,
    alternates: {
      canonical: url(locale),
      languages: { es: url("es"), en: url("en"), "x-default": url("es") },
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: url(locale),
      siteName: siteProfile.name,
      locale: locale === "es" ? "es_MX" : "en_US",
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function Page({ params }: Props) {
  const { locale, channel } = await params;
  setRequestLocale(locale);
  return <ChannelPage channel={findChannel(channel)} />;
}
