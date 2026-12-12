import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  children: ReactNode;
};

export function Button({
  className,
  variant = "primary",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-extrabold transition disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" &&
          "bg-forest-800 text-white shadow-soft hover:bg-forest-700",
        variant === "secondary" && "bg-gold text-forest-950 hover:bg-[#c99b52]",
        variant === "outline" &&
          "border border-forest-800/18 bg-white text-forest-900 hover:border-forest-700 hover:bg-forest-50",
        variant === "ghost" &&
          "bg-transparent text-forest-900 hover:bg-forest-50",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
