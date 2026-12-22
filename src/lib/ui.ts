type ClassValue = string | false | null | undefined;

export const cx = (...values: ClassValue[]) => values.filter(Boolean).join(" ");

type ButtonVariant = "default" | "outline" | "secondary" | "ghost";
type ButtonSize = "default" | "sm" | "lg" | "icon";
type BadgeVariant = "default" | "secondary" | "outline";

const BUTTON_BASE =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ring-offset-background";

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  default: "bg-primary text-primary-foreground shadow-sm shadow-primary/20 hover:bg-primary/90 active:scale-[0.99]",
  outline:
    "border border-border bg-card/70 backdrop-blur-xs text-foreground hover:border-primary/50 hover:bg-primary/10 hover:text-primary dark:hover:bg-primary/[0.12]",
  secondary:
    "bg-secondary text-secondary-foreground hover:bg-slate-200/85 hover:text-foreground dark:hover:bg-white/12",
  ghost:
    "bg-transparent text-muted-foreground hover:bg-slate-200/75 hover:text-foreground dark:hover:bg-secondary/80",
};

const BUTTON_SIZES: Record<ButtonSize, string> = {
  default: "h-10 px-4 py-2",
  sm: "h-8.5 px-3.5 text-xs",
  lg: "h-11 px-5",
  icon: "h-9 w-9",
};

export function buttonClass({
  variant = "default",
  size = "default",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cx(BUTTON_BASE, BUTTON_VARIANTS[variant], BUTTON_SIZES[size], className);
}

const BADGE_BASE =
  "inline-flex items-center rounded-lg border px-2.5 py-0.5 text-xs font-medium transition-colors";

const BADGE_VARIANTS: Record<BadgeVariant, string> = {
  default: "border-transparent bg-primary/10 text-primary",
  secondary: "border-transparent bg-secondary text-secondary-foreground",
  outline:
    "border-border bg-secondary/45 text-secondary-foreground/85 dark:border-border/80 dark:bg-background/60 dark:text-muted-foreground",
};

export function badgeClass({
  variant = "default",
  className,
}: {
  variant?: BadgeVariant;
  className?: string;
} = {}) {
  return cx(BADGE_BASE, BADGE_VARIANTS[variant], className);
}
