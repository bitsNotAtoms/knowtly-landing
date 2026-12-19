import Image from "next/image";

export function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><Image src="/assets/logoX1024.png" alt="" width={1024} height={1024} sizes="64px" /></span>;
}
