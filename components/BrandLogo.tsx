import Image from "next/image";
import { withBase } from "@/lib/paths";

/** Logo z dodaného wordmarku. */
export function BrandLogo({
  light = false,
  className = "",
}: {
  light?: boolean;
  className?: string;
}) {
  const src = withBase(light ? "/logo/logo-on-dark.png" : "/logo/logo.png");

  return (
    <Image
      src={src}
      alt="Ubytování u Holoubka"
      width={1024}
      height={195}
      className={`h-9 w-auto sm:h-10 ${className}`}
      priority
    />
  );
}
