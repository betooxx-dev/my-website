import Image from "next/image";
import { getTranslations } from "next-intl/server";
import ScrollReveal from "@/components/shared/ScrollReveal";

const certifications = [
  {
    id: "14b32802-8369-4957-9ef2-173dc9a444b7",
    name: "Cloud Architecting",
    issuer: "AWS Academy",
    image:
      "https://images.credly.com/images/fcafd0c9-42da-4703-a191-0c397203dc1b/blob",
  },
  {
    id: "e5f886e8-07c2-45d0-b623-275a2b19b5df",
    name: "Cloud Foundations",
    issuer: "AWS Academy",
    image:
      "https://images.credly.com/images/e3541a0c-dd4a-4820-8052-5001006efc85/blob",
  },
  {
    id: "06056294-73c4-4311-8d14-2af9f4aff11e",
    name: "Cloud Security Foundations",
    issuer: "AWS Academy",
    image:
      "https://images.credly.com/images/7f7ea828-a10d-44f8-8baa-58a9c1af7671/blob",
  },
  {
    id: "1c39d316-1f4c-4561-a8be-97dd9caee050",
    name: "Introduction to Cloud Semester 1",
    issuer: "AWS Academy",
    image:
      "https://images.credly.com/images/07c356e3-8132-4a6c-a471-e16a04fb148c/blob",
  },
  {
    id: "e6ae41ce-b611-4e54-ab57-888488650fef",
    name: "Introduction to Cybersecurity",
    issuer: "Cisco",
    image:
      "https://images.credly.com/images/af8c6b4e-fc31-47c4-8dcb-eb7a2065dc5b/I2CS__1_.png",
  },
  {
    id: "e7db0c51-3e82-4a90-8ce4-8abf1225a92f",
    name: "Network Addressing and Basic Troubleshooting",
    issuer: "Cisco",
    image:
      "https://images.credly.com/images/49c099bd-8542-4f48-8c03-f21799dcaf51/image.png",
  },
  {
    id: "61dd506c-dd2b-48ce-92d1-4a959903c12a",
    name: "Networking Basics",
    issuer: "Cisco",
    image:
      "https://images.credly.com/images/5bdd6a39-3e03-4444-9510-ecff80c9ce79/image.png",
  },
  {
    id: "0dde0c9c-24ba-47e8-a436-bb881c31fd73",
    name: "Network Support and Security",
    issuer: "Cisco",
    image:
      "https://images.credly.com/images/a4dd891f-7bf5-4938-8241-50dc81e8cc00/image.png",
  },
  {
    id: "7b9a6a1d-c3d1-4d28-9be7-a9f521cc9bd0",
    name: "Operating Systems Basics",
    issuer: "Cisco",
    image:
      "https://images.credly.com/images/dcdf1a3c-2594-4f4c-a33a-050b4bca58b5/image.png",
  },
] as const;

export default async function CertificationsSection() {
  const t = await getTranslations("certifications");

  return (
    <section
      id="certifications"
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

        <ul className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((certification) => (
            <li key={certification.id} className="border-t border-border">
              <a
                href={`https://www.credly.com/badges/${certification.id}/embedded`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("verifyLabel", { name: certification.name })}
                className="group flex h-full items-center gap-4 rounded-sm py-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <Image
                  src={certification.image}
                  alt=""
                  width={56}
                  height={56}
                  sizes="56px"
                  className="size-14 shrink-0 object-contain"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium leading-snug text-foreground transition-colors group-hover:text-primary">
                    {certification.name}
                  </span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {certification.issuer}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="text-muted-foreground transition-colors group-hover:text-primary"
                >
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
