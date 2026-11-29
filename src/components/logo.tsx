import { cn } from "@/lib/cn";

/**
 * The BPEDIA logo — recreated in vector from the supplied mark:
 * green "BPE" + orange "DIA" wordmark, small orange "The" kicker and a green
 * graduation cap sitting above the "DIA" block.
 */
export function Logo({
  variant = "default",
  className,
  size = "md",
  showWordmark = true,
}: {
  variant?: "default" | "light";
  className?: string;
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
}) {
  const green = variant === "light" ? "#4ade80" : "#12a150";
  const orange = variant === "light" ? "#ff9a4d" : "#f2620f";
  const heights = { sm: "h-8", md: "h-10", lg: "h-14" } as const;

  return (
    <span className={cn("inline-flex items-center", className)}>
      <svg
        viewBox="0 0 252 84"
        role="img"
        aria-label="The BPEDIA"
        className={cn(heights[size], "w-auto")}
      >
        <title>The BPEDIA</title>

        {showWordmark ? (
          <text
            x="8"
            y="24"
            fill={orange}
            fontFamily="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
            fontSize="20"
            fontWeight="800"
            fontStyle="italic"
            letterSpacing="0.4"
          >
            The
          </text>
        ) : null}

        <text
          x="4"
          y="76"
          fontFamily="ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
          fontSize="50"
          fontWeight="900"
          letterSpacing="-2.4"
        >
          <tspan fill={green}>BPE</tspan>
          <tspan fill={orange}>DIA</tspan>
        </text>

        {/* Graduation cap */}
        <g fill={green} transform="translate(150 -8) scale(0.66)">
          <polygon points="12,20 66,42 12,64 -42,42" />
          <path d="M-24,50 L-24,68 Q12,86 48,68 L48,50 Z" opacity="0.92" />
          <rect x="62" y="40" width="5" height="28" rx="2.5" />
          <circle cx="64.5" cy="71" r="5.5" />
        </g>
      </svg>
    </span>
  );
}
