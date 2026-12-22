import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { channels } from "@/config/channels";
import { Link } from "@/i18n/navigation";

/** Mobile-only profile links; desktop reaches the channels by scrolling. */
export default async function HeroChannelLinks() {
  const t = await getTranslations("channels");

  return channels.map(({ slug, name, image, copy }) => (
    <Link
      key={slug}
      href={`/${slug}`}
      className="grid min-h-16 grid-cols-[3rem_1fr_3rem] items-center rounded-2xl border border-mint-50/12 bg-white/70 p-2 text-mint-50 transition-colors hover:border-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-300/60 md:hidden"
    >
      {image ? (
        <Image
          src={image}
          alt=""
          width={96}
          height={96}
          className="size-12 rounded-xl object-cover"
        />
      ) : (
        <span aria-hidden="true" />
      )}
      <span className="min-w-0 px-2 text-center">
        <span className="block font-semibold leading-tight">{name}</span>
        <span className="mt-0.5 block text-[13px] text-secondary">
          {t(`projects.${copy}.subtitle`)}
        </span>
      </span>
      <span aria-hidden="true" className="text-center text-primary">
        →
      </span>
    </Link>
  ));
}
