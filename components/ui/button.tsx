"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
  eventName?: string;
};

export function Button({ href, children, variant = "primary", className, eventName }: ButtonProps) {
  return (
    <Link
      href={href}
      onClick={() => {
        if (eventName) {
          trackEvent(eventName, { destination: href });
        }
      }}
      className={cn(
        "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        variant === "primary"
          ? "bg-brand text-slate-950 shadow-[0_8px_30px_rgba(61,220,132,0.35)] hover:-translate-y-0.5 hover:bg-brand-strong"
          : "border border-white/20 bg-white/5 text-white hover:border-brand/60 hover:bg-white/10",
        className,
      )}
    >
      {children}
    </Link>
  );
}
