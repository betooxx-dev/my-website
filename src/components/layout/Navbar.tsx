import { getTranslations } from "next-intl/server";
import { env } from "@/env";
import { isBlogLinkVisible } from "@/features/blog/public-policy";
import NavbarClient from "./NavbarClient";

export default async function Navbar() {
  const t = await getTranslations("navbar");

  const links = [
    { href: "#experience", label: t("experience") },
    { href: "#personal-projects", label: t("projects") },
    { href: "#certifications", label: t("certifications") },
    ...(isBlogLinkVisible(env.NODE_ENV)
      ? [{ href: "/blog", label: t("blog") }]
      : []),
  ];

  return (
    <NavbarClient
      closeMenuLabel={t("closeMenu")}
      contact={t("contact")}
      links={links}
      menuLabel={t("menu")}
    />
  );
}
