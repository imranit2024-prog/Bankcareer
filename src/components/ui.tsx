import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { AccessStatus } from "@/lib/types";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

export function Section({
  id,
  children,
  className,
  tone = "light",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: "light" | "muted" | "dark";
}) {
  const tones = {
    light: "bg-white",
    muted: "bg-ink-50",
    dark: "bg-brand-950 text-white",
  } as const;
  return (
    <section id={id} className={cn("py-14 sm:py-20", tones[tone], className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  invert = false,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  invert?: boolean;
  action?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        align === "center" && "sm:flex-col sm:items-center sm:text-center",
      )}
    >
      <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
        {eyebrow ? (
          <p
            className={cn(
              "text-[11px] font-bold uppercase tracking-[0.18em]",
              invert ? "text-brand-200" : "text-brand-600",
            )}
          >
            {eyebrow}
          </p>
        ) : null}
        <h2
          className={cn(
            "mt-2 text-[clamp(1.5rem,3.4vw,2.25rem)] font-bold leading-[1.15] tracking-tight",
            invert ? "text-white" : "text-ink-900",
          )}
        >
          {title}
        </h2>
        {description ? (
          <p className={cn("mt-3 text-sm leading-relaxed sm:text-base", invert ? "text-brand-100/85" : "text-ink-500")}>
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

type ButtonProps = {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "gold" | "danger";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  target?: string;
  rel?: string;
  ariaLabel?: string;
};

const VARIANTS: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "bg-brand-600 text-white hover:bg-brand-700 shadow-[0_10px_24px_-14px_rgba(28,79,216,0.9)]",
  secondary: "bg-white text-ink-800 border border-ink-200 hover:border-brand-300 hover:text-brand-700",
  ghost: "bg-transparent text-ink-600 hover:bg-ink-100",
  gold: "bg-amber-glow text-white hover:brightness-105 shadow-[0_10px_24px_-14px_rgba(242,98,15,0.95)]",
  danger: "bg-rose-600 text-white hover:bg-rose-700",
};

const SIZES: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-[15px]",
};

export function buttonClass(variant: ButtonProps["variant"] = "primary", size: ButtonProps["size"] = "md", className?: string) {
  return cn(
    "focus-ring inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition disabled:cursor-not-allowed disabled:opacity-55",
    VARIANTS[variant],
    SIZES[size],
    className,
  );
}

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  onClick,
  type = "button",
  disabled,
  target,
  rel,
  ariaLabel,
}: ButtonProps) {
  const classes = buttonClass(variant, size, className);
  if (href) {
    return (
      <a href={href} className={classes} target={target} rel={rel} aria-label={ariaLabel} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled} aria-label={ariaLabel}>
      {children}
    </button>
  );
}

export function Badge({
  children,
  tone = "brand",
  className,
}: {
  children: ReactNode;
  tone?: "brand" | "jade" | "amber" | "ink" | "rose" | "outline" | "light";
  className?: string;
}) {
  const tones = {
    brand: "bg-brand-50 text-brand-700 border-brand-100",
    jade: "bg-jade-50 text-jade-700 border-jade-100",
    amber: "bg-amber-50 text-amber-800 border-amber-200",
    ink: "bg-ink-100 text-ink-700 border-ink-200",
    rose: "bg-rose-50 text-rose-700 border-rose-100",
    outline: "bg-transparent text-ink-500 border-ink-200",
    light: "bg-white/12 text-white border-white/25",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-wide",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function ConfigTag({ label = "[CONFIG] placeholder data", className }: { label?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border border-dashed border-ink-300 bg-ink-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-500",
        className,
      )}
      title="Client-configurable value — not final content"
    >
      {label}
    </span>
  );
}

export function StatusPill({ status, className }: { status: AccessStatus; className?: string }) {
  const map = {
    none: { label: "Not purchased", tone: "ink" as const },
    purchased: { label: "Purchased", tone: "jade" as const },
    expired: { label: "Expired", tone: "rose" as const },
  };
  const item = map[status];
  return (
    <Badge tone={item.tone} className={className}>
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          status === "purchased" ? "bg-jade-500" : status === "expired" ? "bg-rose-500" : "bg-ink-300",
        )}
      />
      {item.label}
    </Badge>
  );
}

export function Stat({ value, label, className }: { value: string; label: string; className?: string }) {
  return (
    <div className={cn("rounded-2xl border border-ink-100 bg-white px-4 py-3", className)}>
      <p className="metric text-2xl font-bold text-ink-900">{value}</p>
      <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-400">{label}</p>
    </div>
  );
}

export function InfoNote({ children, tone = "brand" }: { children: ReactNode; tone?: "brand" | "amber" | "jade" }) {
  const tones = {
    brand: "border-brand-100 bg-brand-50 text-brand-800",
    amber: "border-amber-200 bg-amber-50 text-amber-900",
    jade: "border-jade-100 bg-jade-50 text-jade-700",
  } as const;
  return <div className={cn("rounded-xl border px-4 py-3 text-xs leading-relaxed sm:text-sm", tones[tone])}>{children}</div>;
}

export function EmptyState({
  title,
  description,
  icon,
  action,
}: {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink-200 bg-ink-50/70 px-6 py-12 text-center">
      {icon ? <div className="mb-3 text-ink-300">{icon}</div> : null}
      <p className="text-base font-semibold text-ink-800">{title}</p>
      <p className="mt-1.5 max-w-md text-sm text-ink-500">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}
