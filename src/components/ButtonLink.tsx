import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  external?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  external
}: ButtonLinkProps) {
  const classes = cn(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm font-semibold uppercase tracking-[0.08em] transition",
    variant === "primary" && "bg-red-600 text-white hover:bg-red-500",
    variant === "secondary" &&
      "border border-white/20 bg-white text-neutral-950 hover:bg-neutral-200",
    variant === "ghost" && "border border-white/15 text-white hover:border-red-500 hover:text-red-100",
    className
  );

  if (external) {
    return (
      <a className={classes} href={href} rel="noreferrer" target="_blank">
        {children}
        <ArrowUpRight aria-hidden="true" size={16} />
      </a>
    );
  }

  return (
    <Link className={classes} href={href}>
      {children}
      <ArrowUpRight aria-hidden="true" size={16} />
    </Link>
  );
}
