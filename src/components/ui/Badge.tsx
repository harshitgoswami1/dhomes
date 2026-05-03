import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "gold" | "dark" | "success" | "muted";
  className?: string;
}

const variants = {
  gold: "bg-amber-900/40 text-amber-300 border border-amber-700/40",
  dark: "bg-white/10 text-white border border-white/10",
  success: "bg-emerald-900/40 text-emerald-300 border border-emerald-700/40",
  muted: "bg-white/[0.06] text-white/60 border border-white/[0.08]",
};

export function Badge({ children, variant = "muted", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-sm text-xs font-medium tracking-wide uppercase",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
