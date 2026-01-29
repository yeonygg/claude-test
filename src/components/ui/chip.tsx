import { type ReactNode } from "react";
import clsx from "clsx";

type ChipVariant = "primary" | "blue" | "red" | "neutral";

interface ChipProps {
  variant?: ChipVariant;
  children: ReactNode;
  onClose?: () => void;
  trend?: { value: string; direction: "up" | "down" };
  className?: string;
}

const variantStyles: Record<ChipVariant, string> = {
  primary: "bg-success-light text-primary",
  blue: "bg-blue-100 text-chart-blue",
  red: "bg-destructive-light text-destructive",
  neutral: "bg-input text-foreground",
};

function Chip({ variant = "primary", children, onClose, trend, className }: ChipProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium",
        variantStyles[variant],
        className
      )}
    >
      {children}
      {trend && (
        <span
          className={clsx(
            "inline-flex items-center text-xs",
            trend.direction === "up" ? "text-primary" : "text-destructive"
          )}
        >
          {trend.direction === "up" ? "↑" : "↓"}
          {trend.value}
        </span>
      )}
      {onClose && (
        <button
          onClick={onClose}
          className="ml-0.5 hover:opacity-70 transition-opacity"
          aria-label="Remove"
        >
          ×
        </button>
      )}
    </span>
  );
}

export { Chip, type ChipProps };
