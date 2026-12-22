import { getTranslations } from "next-intl/server";
import DragSlider from "@/components/shared/DragSlider";
import { companies } from "@/config/companies";
import CompanyMark from "./CompanyMark";

/** Companies with a work card link to it; the rest link to their website. */
const items = [
  { id: "aeromexico", href: "#work-aeromexico" },
  { id: "zifra", href: "https://zifra.mx" },
  { id: "handbook", href: "#work-handbook" },
  { id: "upc", href: "#work-upc" },
  { id: "agora", href: "#work-agora" },
  { id: "hightech", href: "https://htpro.dev" },
  { id: "tpx", href: "https://tpx.mx" },
] as const;

export default async function CompanyStrip() {
  const t = await getTranslations("experience");

  return (
    <div className="border-t border-border py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <DragSlider
          gapClassName="gap-14"
          aria-label={t("companiesLabel")}
          marqueeDesktop
          speed={0.45}
        >
          {items.map(({ id, href }) => {
            const external = href.startsWith("https:");
            return (
              <a
                key={id}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                draggable={false}
                className="group flex min-h-12 shrink-0 select-none items-center gap-3 rounded-sm text-secondary transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
              >
                <CompanyMark id={id} />
                <span className="text-lg font-medium tracking-tight">
                  {companies[id].name}
                </span>
                <span
                  aria-hidden="true"
                  className="-ml-1 text-sm text-primary opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  {external ? "↗" : "↓"}
                </span>
              </a>
            );
          })}
        </DragSlider>
      </div>
    </div>
  );
}
