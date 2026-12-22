import { getTranslations } from "next-intl/server";
import ScrollReveal from "@/components/shared/ScrollReveal";
import SocialLinks from "@/components/shared/SocialLinks";
import { siteProfile } from "@/config/site-profile";

export default async function ContactSection() {
  const t = await getTranslations("contact");

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-border px-4 py-16 sm:px-6 sm:py-24"
    >
      <ScrollReveal className="mx-auto w-full max-w-6xl">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-border bg-card px-6 py-16 text-center sm:px-12 sm:py-24">
          <div
            className="bg-grid mask-fade-edges pointer-events-none absolute inset-0 opacity-60"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-72 w-[40rem] max-w-full -translate-x-1/2 -translate-y-1/3 rounded-full bg-primary/10 blur-3xl"
            aria-hidden
          />

          <div className="relative flex flex-col items-center">
            <h2 className="mx-auto max-w-2xl text-balance font-heading text-4xl leading-[1.05] tracking-tight text-foreground sm:text-6xl">
              {t("title")}
            </h2>
            <p className="mx-auto mt-5 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
              {t("description")}
            </p>

            <a
              href={`mailto:${siteProfile.email}`}
              className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring/50"
            >
              {t("emailLabel")}
            </a>

            <div className="mt-10 flex flex-col items-center gap-3">
              <p className="text-sm text-muted-foreground">
                {t("socialLabel")}
              </p>
              <SocialLinks tone="dark" />
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
