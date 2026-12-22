import Image from "next/image";
import { type CompanyId, companies } from "@/config/companies";

/** Decorative logo: always render the company name next to it. */
export default function CompanyMark({ id }: { id: CompanyId }) {
  const { logo, frame, mark } = companies[id];
  return (
    <span className={`block h-8 shrink-0 overflow-hidden ${frame}`}>
      <Image
        src={logo}
        alt=""
        width={96}
        height={96}
        draggable={false}
        loading="eager"
        className={`h-full ${mark}`}
      />
    </span>
  );
}
