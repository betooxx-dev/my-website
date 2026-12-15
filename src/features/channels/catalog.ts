import { locales } from "@/i18n/routing";
import type messages from "@/messages/es.json";

type Copy = typeof messages.channels;
type Action = { label: keyof Copy["actions"]; href: string };
export type Channel = {
  slug: string;
  name: string;
  order: number;
  visible: boolean;
  accent: string;
  category: string;
  image?: string;
  copy: keyof Copy["projects"];
  profiles: readonly [
    { label: string; href: string },
    ...{ label: string; href: string }[],
  ];
  featured?: Action & { title: keyof Copy["pieces"] };
  actions: readonly Action[];
};

export function publicChannels(entries: readonly Channel[]) {
  const taken = new Set<string>([
    ...locales,
    "blog",
    "studio",
    "opengraph-image",
  ]);
  for (const { slug } of entries) {
    if (
      !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) ||
      slug.startsWith("api") ||
      taken.has(slug)
    )
      throw new Error(`Invalid or reserved channel slug: ${slug}`);
    taken.add(slug);
  }
  return entries
    .filter((entry) => entry.visible)
    .sort((a, b) => a.order - b.order);
}
