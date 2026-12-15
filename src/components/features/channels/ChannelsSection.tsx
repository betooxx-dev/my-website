import { getTranslations } from "next-intl/server";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { channels } from "@/config/channels";
import { Link } from "@/i18n/navigation";
import ChannelArt from "./ChannelArt";

export default async function ChannelsSection() {
  if (!channels.length) return null;
  const t = await getTranslations("channels");
  return (
    <section
      id="personal-projects"
      className="scroll-mt-20 border-t border-border py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-center font-heading text-4xl tracking-tight sm:text-left sm:text-5xl">
          {t("section")}
        </h2>
        <div className="mt-10 grid gap-12 md:grid-cols-2">
          {channels.map(({ name, slug, image, accent, copy }) => (
            <ScrollReveal key={slug}>
              <article className="flex h-full flex-col">
                {image && <ChannelArt src={image} />}
                <h3 className="mt-6 font-heading text-4xl tracking-tight">
                  {name}
                </h3>
                <p className="mt-2 font-mono text-sm" style={{ color: accent }}>
                  {t(`projects.${copy}.subtitle`)}
                </p>
                <p className="mt-4 mb-3 max-w-prose leading-relaxed text-secondary">
                  {t(`projects.${copy}.summary`)}
                </p>
                <Link
                  className="group mt-auto inline-flex min-h-11 items-center gap-2 self-start rounded-sm font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4"
                  href={`/${slug}`}
                  style={{ color: accent }}
                >
                  {t("discover")}
                  <span className="sr-only"> {name}</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform motion-safe:group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
