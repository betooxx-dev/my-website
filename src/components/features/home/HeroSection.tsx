import { getImageProps } from "next/image";
import { getTranslations } from "next-intl/server";
import SocialLinks from "@/components/shared/SocialLinks";
import TiltCard from "@/components/shared/TiltCard";
import { siteProfile } from "@/config/site-profile";
import HeroChannelLinks from "./HeroChannelLinks";

export default async function HeroSection() {
  const t = await getTranslations("hero");
  const alt = t("bannerAlt");
  const { props: portrait } = getImageProps({
    src: siteProfile.image,
    alt,
    fill: true,
    sizes: "420px",
  });
  const { props: avatar } = getImageProps({
    src: siteProfile.avatar,
    alt,
    width: 112,
    height: 112,
    loading: "eager",
    fetchPriority: "high",
  });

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

      <div className="relative z-10 mx-auto grid min-h-dvh w-full max-w-5xl grid-cols-1 content-start items-center gap-5 px-6 pb-12 pt-24 sm:px-10 md:content-normal md:pb-16 md:grid-cols-[minmax(300px,420px)_1fr] md:gap-16 md:px-10 md:pt-36">
        {/* Portrait — round avatar on mobile, LEFT card on desktop */}
        <div className="hero-card-reveal mx-auto w-28 md:w-full">
          <TiltCard max={4} glare={false} className="group relative">
            <div
              className="relative aspect-square w-full overflow-hidden rounded-full md:aspect-[4/5] md:rounded-[28px]"
              style={{
                boxShadow:
                  "0 30px 80px -28px rgba(17,24,39,0.22), 0 0 0 1px rgba(17,24,39,0.08) inset",
              }}
            >
              <picture>
                <source
                  media="(min-width: 768px)"
                  srcSet={portrait.srcSet}
                  sizes={portrait.sizes}
                />
                <img
                  {...avatar}
                  alt={alt}
                  className="absolute inset-0 size-full object-cover md:object-[60%_center]"
                />
              </picture>
              {/* Bottom-anchoring gradient for the caption below */}
              <div
                aria-hidden
                className="absolute inset-0 hidden bg-gradient-to-t from-pine-900/40 md:block via-transparent to-transparent"
              />
            </div>
          </TiltCard>

          {/* Editorial caption below the card */}
          <p className="mt-5 hidden font-mono text-[11px] tracking-[0.15em] text-muted-foreground uppercase md:block">
            {t("portraitLabel")}
          </p>
        </div>

        {/* RIGHT — Editorial type block */}
        <div className="relative text-center md:text-left">
          {/* Greeting eyebrow */}
          <div className="mb-6 hidden overflow-hidden md:block">
            <div className="hero-text-line flex items-center gap-3">
              <span className="h-px w-8 bg-amber-400/60" />
              <span className="font-mono text-[11px] tracking-[0.3em] text-amber-400 uppercase">
                {t("greeting")}
              </span>
            </div>
          </div>

          {/* Display name */}
          <div className="overflow-hidden">
            <div className="hero-text-line hero-lcp-line">
              <h1 className="pb-1 font-heading text-[clamp(2rem,10.5vw,2.75rem)] font-medium leading-none tracking-[-0.035em] text-mint-50 md:pb-0 md:text-[clamp(3.5rem,8vw,7rem)] md:leading-[0.9] md:tracking-[-0.045em]">
                {t("name")}
              </h1>
            </div>
          </div>

          {/* Hairline underline that draws in */}
          <div className="mt-5 mb-7 hidden h-px max-w-sm bg-gradient-to-r from-amber-400/80 via-amber-400/40 to-transparent hero-line-draw md:block" />

          {/* Italic subtitle + description */}
          <div className="overflow-hidden">
            <div className="hero-text-line">
              <p
                className="font-heading italic text-secondary"
                style={{ fontSize: "clamp(1.25rem, 2.3vw, 2rem)" }}
              >
                {t("title")}
              </p>
              <p className="mx-auto mt-2 max-w-sm text-pretty text-[15px] leading-relaxed text-secondary md:mx-0 md:mt-5 md:max-w-md md:text-lg md:text-wrap">
                {t("subtitle")}
                <span className="hidden md:inline"> {t("subtitleDetail")}</span>
              </p>
            </div>
          </div>

          {/* Mobile puts the profiles above the links; desktop below them */}
          <div className="mt-3 flex justify-center md:hidden">
            <SocialLinks tone="lightSolid" size="touch" />
          </div>

          <div className="overflow-hidden">
            <div className="hero-text-line mx-auto mt-4 flex max-w-md flex-col gap-3 p-1 md:mx-0 md:mt-8 md:max-w-none md:flex-row md:items-center md:p-0">
              <HeroChannelLinks />
              <a
                href="#experience"
                className="group inline-flex min-h-14 items-center justify-center rounded-2xl bg-amber-400 px-6 text-base md:min-h-12 md:rounded-full md:text-sm font-semibold text-pine-900 shadow-[0_18px_48px_-22px_rgba(21,128,91,0.6)] transition-all duration-300 hover:bg-amber-300 hover:shadow-[0_22px_54px_-20px_rgba(21,128,91,0.7)] focus:outline-none focus:ring-2 focus:ring-amber-300/60"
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
                href={`mailto:${siteProfile.email}`}
                className="inline-flex min-h-14 items-center justify-center rounded-2xl border border-mint-50/18 bg-mint-50/[0.03] px-6 text-base md:min-h-12 md:rounded-full md:text-sm font-medium text-secondary backdrop-blur-md transition-all duration-300 hover:border-mint-50/35 hover:bg-mint-50/[0.07] hover:text-mint-50 focus:outline-none focus:ring-2 focus:ring-mint-50/20"
              >
                {t("secondaryCta")}
              </a>
            </div>
          </div>

          {/* Social links */}
          <div className="hidden overflow-hidden md:block">
            <div className="hero-text-line mt-10 flex flex-wrap items-center gap-6">
              <SocialLinks tone="lightSolid" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
