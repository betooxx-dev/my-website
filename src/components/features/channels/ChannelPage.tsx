import { getTranslations } from "next-intl/server";
import type { Channel } from "@/features/channels/catalog";
import { Link } from "@/i18n/navigation";
import ChannelArt from "./ChannelArt";

const linkStyle =
  "inline-flex min-h-11 items-center gap-2 rounded-sm font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4";

export default async function ChannelPage({ channel }: { channel: Channel }) {
  const { name, accent, copy, image, profiles, actions, featured } = channel;
  const t = await getTranslations("channels");
  return (
    <main className="mx-auto max-w-6xl px-4 pt-24 pb-20 sm:px-6 sm:pt-32">
      <Link
        href="/#personal-projects"
        className={`${linkStyle} text-sm text-secondary`}
      >
        <span aria-hidden="true">←</span>
        {t("section")}
      </Link>
      <div className="mt-5 grid items-center gap-6 md:grid-cols-2 md:gap-12">
        <div className={image ? "" : "md:col-span-2"}>
          <h1 className="font-heading text-[clamp(2.45rem,6vw,4.75rem)] leading-tight tracking-tight">
            {name}
          </h1>
          <p className="mt-2 font-mono text-lg" style={{ color: accent }}>
            {t(`projects.${copy}.subtitle`)}
          </p>
          <p className="mt-5 max-w-prose text-lg leading-relaxed text-secondary">
            {t(`projects.${copy}.intro`)}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4">
            {profiles.map(({ label, href }) => (
              <a
                className={linkStyle}
                key={href}
                href={href}
                rel="noreferrer"
                style={{ color: accent }}
              >
                {label}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
        {featured ? (
          <a
            href={featured.href}
            rel="noreferrer"
            className="group rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            {image && <ChannelArt src={image} priority />}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <span className="font-heading text-2xl">
                {t(`pieces.${featured.title}`)}
              </span>
              <span
                className="font-medium underline-offset-4 group-hover:underline"
                style={{ color: accent }}
              >
                {t(`actions.${featured.label}`)}{" "}
                <span aria-hidden="true">↗</span>
              </span>
            </div>
          </a>
        ) : (
          image && <ChannelArt src={image} priority />
        )}
      </div>
      <section className="mt-12 grid gap-5 border-t border-border py-12 md:mt-16 md:grid-cols-[2fr_3fr] md:gap-12 md:py-16">
        <h2 className="text-balance font-heading text-3xl tracking-tight sm:text-4xl">
          {t("why", { name })}
        </h2>
        <p className="text-pretty text-lg leading-relaxed text-secondary">
          {t(`projects.${copy}.story`)}
        </p>
      </section>
      <section className="border-t border-border pt-12 md:pt-16">
        <h2 className="text-balance font-heading text-4xl tracking-tight sm:text-5xl">
          {t(`projects.${copy}.question`)}
        </h2>
        <p className="mt-4 text-lg text-secondary">
          {t(`projects.${copy}.invite`)}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {actions.map(({ label, href }, index) => (
            <a
              key={href}
              href={href}
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-full border px-5 py-3 text-center font-medium transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4"
              style={{
                borderColor: accent,
                backgroundColor: index === 0 ? accent : undefined,
                color: index === 0 ? "white" : accent,
              }}
            >
              {t(`actions.${label}`)}
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
