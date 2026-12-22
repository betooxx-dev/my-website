import { getTranslations } from "next-intl/server";
import CaseArt from "@/components/features/cases/CaseArt";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { companies } from "@/config/companies";
import CompanyMark from "./CompanyMark";

export default async function ExperienceSection() {
  const t = await getTranslations("experience");
  const cases = [
    {
      id: "aeromexico",
      role: t("cases.aeromexico.role"),
      title: t("cases.aeromexico.title"),
      body: t("cases.aeromexico.body"),
      stack: ["AWS AgentCore", "Bedrock", "RAG", "Docker"],
    },
    {
      id: "handbook",
      role: t("cases.handbook.role"),
      title: t("cases.handbook.title"),
      body: t("cases.handbook.body"),
      stack: ["Python", "FastAPI", "Next.js", "PostgreSQL"],
    },
    {
      id: "upc",
      role: t("cases.upc.role"),
      title: t("cases.upc.title"),
      body: t("cases.upc.body"),
      stack: ["Python", "Flask", "Angular", "Docker"],
    },
    {
      id: "agora",
      role: t("cases.agora.role"),
      title: t("cases.agora.title"),
      body: t("cases.agora.body"),
      stack: ["TypeScript", "Node.js", "Python", "Airflow"],
    },
  ] as const;

  return (
    <section
      id="experience"
      className="scroll-mt-20 border-t border-border py-16 sm:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <ScrollReveal>
          <h2 className="text-balance font-heading text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
            {t("sectionTitle")}
          </h2>
          <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
            {t("description")}
          </p>
        </ScrollReveal>

        <div className="mt-10 grid gap-x-10 gap-y-14 sm:mt-14 md:grid-cols-2">
          {cases.map((item) => (
            <ScrollReveal key={item.id} className="h-full">
              <article className="flex h-full flex-col">
                <CaseArt name={item.id} />
                <a
                  href={companies[item.id].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-5 flex min-h-11 items-center gap-3 self-start rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  <CompanyMark id={item.id} />
                  <span className="text-sm leading-snug text-muted-foreground">
                    <span className="block text-base font-medium text-foreground transition-colors group-hover:text-primary">
                      {companies[item.id].name}{" "}
                      <span
                        aria-hidden="true"
                        className="text-sm text-muted-foreground transition-colors group-hover:text-primary"
                      >
                        ↗
                      </span>
                    </span>
                    {item.role}
                  </span>
                </a>
                <h3 className="mt-4 text-balance font-heading text-2xl leading-snug tracking-tight text-foreground sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-pretty leading-relaxed text-secondary">
                  {item.body}
                </p>
                <p className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground">
                  {item.stack.join(" · ")}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
