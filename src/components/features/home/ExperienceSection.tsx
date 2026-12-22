import { getTranslations } from "next-intl/server";
import CaseArt from "@/components/features/cases/CaseArt";
import ScrollReveal from "@/components/shared/ScrollReveal";

export default async function ExperienceSection() {
  const t = await getTranslations("experience");
  const cases = [
    {
      id: "aeromexico",
      company: "Aeroméxico",
      role: t("cases.aeromexico.role"),
      title: t("cases.aeromexico.title"),
      body: t("cases.aeromexico.body"),
      stack: ["AWS AgentCore", "Bedrock", "RAG", "Docker"],
    },
    {
      id: "handbook",
      company: "Handbook",
      role: t("cases.handbook.role"),
      title: t("cases.handbook.title"),
      body: t("cases.handbook.body"),
      stack: ["Python", "FastAPI", "Next.js", "PostgreSQL"],
    },
    {
      id: "upc",
      company: "UPC",
      role: t("cases.upc.role"),
      title: t("cases.upc.title"),
      body: t("cases.upc.body"),
      stack: ["Python", "Flask", "Angular", "Docker"],
    },
    {
      id: "agora",
      company: "Agora Partnerships",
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
                <p className="mt-5 text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">
                    {item.company}
                  </span>
                  {" · "}
                  {item.role}
                </p>
                <h3 className="mt-2 text-balance font-heading text-2xl leading-snug tracking-tight text-foreground sm:text-3xl">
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
