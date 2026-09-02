import type { ReactNode } from "react";
import Link from "next/link";

import { cn } from "@/lib/cn";
import { withBasePath } from "@/lib/paths";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function ButtonLink({ href, children, variant = "secondary", className }: ButtonLinkProps) {
  const isExternal = href.startsWith("http");
  const isEmail = href.startsWith("mailto:");
  const isInternalRoute = href.startsWith("/") && !href.includes(".");
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-sm px-3 py-2 text-sm font-medium transition focus-visible:outline-slate-500",
    variant === "primary"
      ? "bg-slate-900 text-white hover:bg-slate-700"
      : "border border-slate-300 bg-white text-slate-700 hover:border-slate-500 hover:bg-slate-50",
    className
  );

  if (isInternalRoute) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={isExternal || isEmail ? href : withBasePath(href)}
      className={classes}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
    >
      {children}
    </a>
  );
}
