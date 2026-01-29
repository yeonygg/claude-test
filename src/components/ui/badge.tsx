import { type ReactNode } from "react";
import clsx from "clsx";

type BadgeVariant = "tier" | "scale" | "trend-up" | "trend-down";

interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  tier: "rounded-full border border-primary text-primary bg-transparent",
  scale: "rounded bg-primary text-primary-foreground",
  "trend-up": "rounded text-primary bg-success-light",
  "trend-down": "rounded text-destructive bg-destructive-light",
};

function Badge({ variant = "tier", children, className }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center px-2 py-0.5 text-xs font-semibold",
        variantStyles[variant],
        className
      )}
    >
      {variant === "trend-up" && <span className="mr-0.5">↑</span>}
      {variant === "trend-down" && <span className="mr-0.5">↓</span>}
      {children}
    </span>
  );
}

export { Badge, type BadgeProps };
