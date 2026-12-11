import Image from "next/image";
import { cn } from "@/lib/cn";

/** Logo L'Élan : icône or et mot ORIMEXO en Cinzel. */
export function Logo({
  tone = "dark",
  size = "md",
  className,
}: {
  tone?: "dark" | "light";
  size?: "sm" | "md";
  className?: string;
}) {
  const icon = tone === "light" ? "/brand/icone-sur-fond-sombre.svg" : "/brand/icone-sur-fond-clair.svg";
  const px = size === "sm" ? 36 : 44;
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <Image src={icon} alt="" width={px} height={px} unoptimized priority />
      <span
        className={cn(
          "font-brand tracking-[0.28em]",
          size === "sm" ? "text-lg" : "text-[1.35rem]",
          tone === "light" ? "text-ivory" : "text-ink",
        )}
      >
        ORIMEXO
      </span>
    </span>
  );
}
