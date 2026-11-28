import Image from "next/image";
import logoLight from "@/assets/kaamco-logo-light.png";
import logoDark from "@/assets/kaamco-logo-dark.png";

const alt = "KAAM-CO — The Force Behind Success";

/** Original navy logo on white; the white-text version on navy bands (`onDark`). */
export default function Logo({
  className = "h-9",
  preload = false,
  onDark = false,
}: {
  className?: string;
  preload?: boolean;
  onDark?: boolean;
}) {
  if (onDark) return <Image src={logoLight} alt={alt} sizes="220px" className={`w-auto ${className}`} />;
  return (
    <>
      <Image src={logoLight} alt={alt} sizes="220px" className={`w-auto light:hidden ${className}`} />
      <Image src={logoDark} alt={alt} sizes="220px" preload={preload} className={`hidden w-auto light:block ${className}`} />
    </>
  );
}
