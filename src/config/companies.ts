/** `mark` crops the padding each source file ships with, so logos match in size. */
export const companies = {
  aeromexico: {
    name: "Aeroméxico",
    logo: "/aeromexico.svg",
    frame: "w-[2.6rem]",
    mark: "max-w-none w-auto object-left",
  },
  zifra: {
    name: "Zifra",
    logo: "/zifra.png",
    frame: "w-8 rounded-lg",
    mark: "w-full scale-[1.9] origin-[50%_43%]",
  },
  handbook: {
    name: "Handbook",
    logo: "/handbook.png",
    frame: "w-8 rounded-lg",
    mark: "w-full scale-[1.3]",
  },
  upc: {
    name: "UPC",
    logo: "/upc.png",
    frame: "w-8 rounded-full",
    mark: "w-full scale-[2.25] origin-[50%_34%]",
  },
  agora: {
    name: "Agora Partnerships",
    logo: "/agora-partnerships.png",
    frame: "w-8",
    mark: "w-full object-contain",
  },
  hightech: {
    name: "Hightech",
    logo: "/hightech.png",
    frame: "w-8",
    mark: "w-full scale-[2.2]",
  },
  tpx: {
    name: "TPX Security",
    logo: "/tpx.png",
    frame: "w-12",
    mark: "w-full object-cover",
  },
} as const;

export type CompanyId = keyof typeof companies;
