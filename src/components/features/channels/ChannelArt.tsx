import Image from "next/image";

export default function ChannelArt({
  src,
  priority = false,
}: {
  src: string;
  priority?: boolean;
}) {
  return (
    <Image
      alt=""
      width={1200}
      height={630}
      src={src}
      sizes="(min-width: 1152px) 528px, (min-width: 768px) 46vw, 94vw"
      loading={priority ? "eager" : "lazy"}
      className="aspect-[1200/630] w-full rounded-3xl object-cover"
    />
  );
}
