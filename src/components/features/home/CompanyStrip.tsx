import { getTranslations } from "next-intl/server";
import DragSlider from "@/components/shared/DragSlider";
import { type CompanyId, companies } from "@/config/companies";
import CompanyMark from "./CompanyMark";

const companyIds = Object.keys(companies) as CompanyId[];

export default async function CompanyStrip() {
  const t = await getTranslations("experience");

  return (
    <div className="border-t border-border py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <DragSlider gapClassName="gap-14" aria-label={t("companiesLabel")}>
          {companyIds.map((id) => {
            const company = companies[id];
            const label = (
              <>
                <CompanyMark id={id} />
                <span className="text-lg font-medium tracking-tight">
                  {company.name}
                </span>
              </>
            );
            const layout =
              "flex min-h-12 shrink-0 select-none items-center gap-3 text-secondary";

            // A company without a live website is shown as plain text.
            if (!("href" in company)) {
              return (
                <span key={id} className={layout}>
                  {label}
                </span>
              );
            }
            return (
              <a
                key={id}
                href={company.href}
                target="_blank"
                rel="noopener noreferrer"
                draggable={false}
                className={`group ${layout} rounded-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring`}
              >
                {label}
                <span
                  aria-hidden="true"
                  className="-ml-1 text-sm text-primary opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  ↗
                </span>
              </a>
            );
          })}
        </DragSlider>
      </div>
    </div>
  );
}
