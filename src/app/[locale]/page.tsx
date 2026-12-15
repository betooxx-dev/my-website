import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import ChannelsSection from "@/components/features/channels/ChannelsSection";
import AboutSection from "@/components/features/home/AboutSection";
import CertificationsSection from "@/components/features/home/CertificationsSection";
import ContactSection from "@/components/features/home/ContactSection";
import ExperienceSection from "@/components/features/home/ExperienceSection";
import HeroSection from "@/components/features/home/HeroSection";
import ProjectsSection from "@/components/features/home/ProjectsSection";
import { siteProfile, siteSocialUrls } from "@/config/site-profile";
import { env } from "@/env";
import { localizedPath } from "@/i18n/paths";
import { type Locale, routing } from "@/i18n/routing";

type HomePageProps = {
  params: Promise<{ locale: Locale }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const base = env.NEXT_PUBLIC_SITE_URL;
  const pageUrl = `${base}${localizedPath(locale)}`;

  return {
    title: { absolute: t("title") },
    description: t("description"),
    alternates: {
      canonical: pageUrl,
      languages: {
        es: `${base}/`,
        en: `${base}/en`,
        "x-default": base,
      },
    },
    openGraph: {
      type: "website",
      title: t("title"),
      description: t("description"),
      url: pageUrl,
      siteName: siteProfile.name,
      locale: locale === "es" ? "es_MX" : "en_US",
      alternateLocale: locale === "es" ? ["en_US"] : ["es_MX"],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      creator: siteProfile.social.x.handle,
    },
  };
}

export default async function Home({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [metadataT, heroT] = await Promise.all([
    getTranslations({ locale, namespace: "metadata" }),
    getTranslations({ locale, namespace: "hero" }),
  ]);
  const base = env.NEXT_PUBLIC_SITE_URL;
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${base}/#person`,
    name: siteProfile.name,
    url: `${base}${localizedPath(locale)}`,
    image: `${base}${siteProfile.image}`,
    jobTitle: heroT("title"),
    description: metadataT("description"),
    email: siteProfile.email,
    sameAs: siteSocialUrls,
    knowsAbout: [
      "Software engineering",
      "Product engineering",
      "Web development",
      "Operational improvement",
      "Cloud computing",
      "Cybersecurity",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD is serialized from trusted static data and escaped for HTML.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
        }}
      />
      <main>
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />
        <ChannelsSection />
        <AboutSection />
        <CertificationsSection />
        <ContactSection />
      </main>
    </>
  );
}
