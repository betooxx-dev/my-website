import { publicChannels } from "@/features/channels/catalog";
import { siteProfile } from "./site-profile";

const mmaProfile = "https://www.instagram.com/betooxxmma/";
export const channels = publicChannels([
  {
    slug: "betooxxdev",
    name: "Betooxx Dev",
    order: 10,
    visible: true,
    copy: "dev",
    category: "technology",
    accent: "#076454",
    image: "/channels/dev.png",
    profiles: [
      {
        label: "Instagram · @betooxxdev",
        href: "https://www.instagram.com/betooxxdev/",
      },
    ],
    actions: [
      { label: "suggest", href: "https://ig.me/m/betooxxdev" },
      {
        label: "collaborate",
        href: `mailto:${siteProfile.email}?subject=${encodeURIComponent("Colaboración con Betooxx Dev")}`,
      },
    ],
  },
  {
    slug: "betooxxmma",
    name: "Betooxx MMA",
    order: 20,
    visible: true,
    copy: "mma",
    category: "sports",
    accent: "#b5091c",
    image: "/channels/mma.png",
    profiles: [{ label: "Instagram · @betooxxmma", href: mmaProfile }],
    featured: {
      title: "lopes",
      label: "watch",
      href: "https://www.instagram.com/p/Dg8ahmnCr8c/",
    },
    actions: [{ label: "debate", href: mmaProfile }],
  },
]);
