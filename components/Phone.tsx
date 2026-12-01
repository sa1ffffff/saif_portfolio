import Image, { type StaticImageData } from "next/image";

type Props = { src: StaticImageData; alt: string; priority?: boolean; className?: string; sizes?: string };

export default function Phone({ src, alt, priority, className = "", sizes = "320px" }: Props) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone-screen">
        <Image src={src} alt={alt} priority={priority} fill sizes={sizes} quality={90} />
      </div>
    </div>
  );
}
