import { getTranslations } from "next-intl/server";
import ScrollReveal from "@/components/shared/ScrollReveal";

function LayersIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      <path d="m12 2 8 4-8 4-8-4 8-4Z" />
      <path d="m4 12 8 4 8-4" />
      <path d="m4 18 8 4 8-4" />
    </svg>
  );
}

function CompassIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2Z" />
    </svg>
  );
}

function PenIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" />
    </svg>
  );
}

export default async function AboutSection() {
  const t = await getTranslations("about");
  const pillars = [
    {
      icon: <CompassIcon />,
      title: t("pillars.understand.title"),
      body: t("pillars.understand.body"),
    },
    {
      icon: <PenIcon />,
      title: t("pillars.clarity.title"),
      body: t("pillars.clarity.body"),
    },
    {
      icon: <LayersIcon />,
      title: t("pillars.ownership.title"),
      body: t("pillars.ownership.body"),
    },
  ];

  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-border py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <ScrollReveal>
            <h2 className="text-balance font-heading text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
              {t("sectionTitle")}
            </h2>
          </ScrollReveal>

          <div>
            <ScrollReveal delay={0.1}>
              <p className="text-pretty text-lg leading-relaxed text-foreground/90">
                {t("body")}
              </p>
            </ScrollReveal>

            <div className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-6">
              {pillars.map((pillar, index) => (
                <ScrollReveal key={pillar.title} delay={0.16 + index * 0.06}>
                  <div className="h-full border-t border-border pt-5">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      {pillar.icon}
                    </span>
                    <h3 className="mt-4 text-base font-medium text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {pillar.body}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
