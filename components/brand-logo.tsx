import Link from "next/link"
import { cn } from "@/lib/utils"

type BrandLogoProps = {
  href?: string
  className?: string
  showWordmark?: boolean
  size?: "sm" | "md" | "lg"
}

const sizeStyles = {
  sm: {
    monogram: "text-xl tracking-[0.12em]",
    wordmark: "text-[10px] tracking-[0.28em]",
  },
  md: {
    monogram: "text-2xl tracking-[0.14em]",
    wordmark: "text-xs tracking-[0.32em]",
  },
  lg: {
    monogram: "text-3xl tracking-[0.16em]",
    wordmark: "text-sm tracking-[0.35em]",
  },
}

export function BrandLogo({
  href = "/",
  className,
  showWordmark = true,
  size = "md",
}: BrandLogoProps) {
  const styles = sizeStyles[size]

  const content = (
    <div className={cn("flex items-center gap-3", className)}>
      <span
        className={cn(
          "font-logo font-bold uppercase text-gold-brand",
          styles.monogram
        )}
      >
        NXS
      </span>
      {showWordmark && (
        <span
          className={cn(
            "hidden font-sans font-medium uppercase text-white sm:inline",
            styles.wordmark
          )}
        >
          Advisory Group
        </span>
      )}
      <span className="sr-only">NXS Advisory Group</span>
    </div>
  )

  if (!href) return content

  return (
    <Link href={href} className="inline-flex items-center">
      {content}
    </Link>
  )
}
