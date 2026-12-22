import Image from "next/image";
import { getTranslations } from "next-intl/server";
import DragSlider from "@/components/shared/DragSlider";

const companies = [
  {
    name: "Aeroméxico",
    logo: "/aeromexico.svg",
    wordmark: true,
    href: "https://www.aeromexico.com",
  },
  { name: "Zifra", logo: "/zifra.png", href: "https://zifra.mx" },
  { name: "Handbook", logo: "/handbook.png", href: "https://handbookai.io" },
  {
    name: "UPC",
    logo: "/upc.png",
    href: "https://www.upc.edu/es?set_language=es",
  },
  {
    name: "Agora Partnerships",
    logo: "/agora-partnerships.png",
    href: "https://agora2030.org",
  },
  { name: "Hightech", logo: "/hightech.png", href: "https://htpro.dev" },
  { name: "TPX Security", logo: "/tpx.png", href: "https://tpx.mx" },
] as const;

export default async function CompanyStrip() {
  const t = await getTranslations("experience");

  return (
    <section
      aria-label={t("companiesLabel")}
      className="border-t border-border py-8"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <DragSlider
          gapClassName="gap-12"
          aria-label={t("companiesLabel")}
          marqueeDesktop
          speed={0.45}
        >
          {companies.map((company) => (
            <a
              key={company.name}
              href={company.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-11 shrink-0 select-none items-center gap-3 rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
            >
              {"wordmark" in company ? (
                <Image
                  src={company.logo}
                  alt={company.name}
                  width={165}
                  height={25}
                  className="h-6 w-auto max-w-none opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                />
              ) : (
                <>
                  <Image
                    src={company.logo}
                    alt=""
                    width={28}
                    height={28}
                    className="size-7 object-contain opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                  />
                  <span className="text-lg font-medium tracking-tight">
                    {company.name}
                  </span>
                </>
              )}
            </a>
          ))}
        </DragSlider>
      </div>
    </section>
  );
}
