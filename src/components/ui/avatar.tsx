import clsx from "clsx";

type AvatarSize = "sm" | "md";

interface AvatarProps {
  initials: string;
  size?: AvatarSize;
  className?: string;
}

const sizeStyles: Record<AvatarSize, string> = {
  sm: "h-7 w-7 text-xs",
  md: "h-9 w-9 text-sm",
};

function Avatar({ initials, size = "md", className }: AvatarProps) {
  return (
    <div
      className={clsx(
        "inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground font-medium",
        sizeStyles[size],
        className
      )}
    >
      {initials.slice(0, 2).toUpperCase()}
    </div>
  );
}

export { Avatar, type AvatarProps };
