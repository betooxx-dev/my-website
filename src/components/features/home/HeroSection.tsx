import Image from "next/image";
import { getTranslations } from "next-intl/server";
import SocialLinks from "@/components/shared/SocialLinks";
import TiltCard from "@/components/shared/TiltCard";

export default async function HeroSection() {
  const t = await getTranslations("hero");

  return (
    <section
      id="top"
      className="relative min-h-dvh overflow-hidden bg-pine-900"
    >
      {/* Aurora — biased to the right so it reinforces the type block */}
      <div className="aurora absolute inset-0 translate-x-1/4" aria-hidden />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(250,250,249,0.86),transparent)]"
      />

      <div className="relative z-10 mx-auto grid min-h-dvh w-full max-w-5xl grid-cols-1 items-center gap-12 px-6 pb-16 pt-28 sm:px-10 md:grid-cols-[minmax(300px,420px)_1fr] md:gap-16 md:px-10 md:pt-36">
        {/* LEFT — Portrait card */}
        <div className="hero-card-reveal order-2 mx-auto w-full max-w-[320px] md:order-none md:max-w-none">
          <TiltCard max={4} glare={false} className="group relative">
            <div
              className="relative aspect-[4/5] w-full overflow-hidden rounded-[28px]"
              style={{
                boxShadow:
                  "0 30px 80px -28px rgba(17,24,39,0.22), 0 0 0 1px rgba(17,24,39,0.08) inset",
              }}
            >
              <Image
                src="/banner-com-02.png"
                alt={t("bannerAlt")}
                fill
                sizes="(max-width: 768px) 90vw, 420px"
                className="object-cover object-[60%_center]"
                preload
                quality={75}
              />
              {/* Bottom-anchoring gradient for the caption below */}
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-pine-900/40 via-transparent to-transparent"
              />
            </div>
          </TiltCard>

          {/* Editorial caption below the card */}
          <p className="mt-5 text-center font-mono text-[11px] tracking-[0.15em] text-muted-foreground uppercase md:text-left">
            {t("portraitLabel")}
          </p>
        </div>

        {/* RIGHT — Editorial type block */}
        <div className="relative order-1 text-center md:order-none md:text-left">
          {/* Greeting eyebrow */}
          <div className="mb-6 overflow-hidden">
            <div className="hero-text-line flex items-center justify-center gap-3 md:justify-start">
              <span className="h-px w-8 bg-amber-400/60" />
              <span className="font-mono text-[11px] tracking-[0.3em] text-amber-400 uppercase">
                {t("greeting")}
              </span>
            </div>
          </div>

          {/* Display name */}
          <div className="overflow-hidden">
            <div className="hero-text-line hero-lcp-line">
              <h1
                className="font-heading font-medium leading-[0.9] tracking-[-0.045em] text-mint-50"
                style={{ fontSize: "clamp(3.5rem, 8vw, 7rem)" }}
              >
                {t("name")}
              </h1>
            </div>
          </div>

          {/* Hairline underline that draws in */}
          <div className="mt-5 mb-7 h-px max-w-sm bg-gradient-to-r from-amber-400/80 via-amber-400/40 to-transparent hero-line-draw mx-auto md:mx-0" />

          {/* Italic subtitle + description */}
          <div className="overflow-hidden">
            <div className="hero-text-line">
              <p
                className="font-heading italic text-secondary"
                style={{ fontSize: "clamp(1.25rem, 2.3vw, 2rem)" }}
              >
                {t("title")}
              </p>
              <p className="mt-5 max-w-md text-[17px] leading-relaxed text-secondary md:text-lg mx-auto md:mx-0">
                {t("subtitle")}
              </p>
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="hero-text-line mt-8 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
              <a
                href="#experience"
                className="group inline-flex min-h-12 items-center justify-center rounded-full bg-amber-400 px-6 text-sm font-semibold text-pine-900 shadow-[0_18px_48px_-22px_rgba(21,128,91,0.6)] transition-all duration-300 hover:bg-amber-300 hover:shadow-[0_22px_54px_-20px_rgba(21,128,91,0.7)] focus:outline-none focus:ring-2 focus:ring-amber-300/60"
              >
                {t("primaryCta")}
                <span
                  aria-hidden
                  className="ml-2 transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-mint-50/18 bg-mint-50/[0.03] px-6 text-sm font-medium text-secondary backdrop-blur-md transition-all duration-300 hover:border-mint-50/35 hover:bg-mint-50/[0.07] hover:text-mint-50 focus:outline-none focus:ring-2 focus:ring-mint-50/20"
              >
                {t("secondaryCta")}
              </a>
            </div>
          </div>

          {/* Social links */}
          <div className="overflow-hidden">
            <div className="hero-text-line mt-10 flex flex-wrap items-center justify-center gap-6 md:justify-start">
              <SocialLinks tone="lightSolid" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
