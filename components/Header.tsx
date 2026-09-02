import Link from "next/link";

import { Container } from "@/components/Container";
import { LanguageToggle } from "@/components/LanguageToggle";
import { LocalizedText } from "@/components/LocalizedText";
import { homeCopy, navItems } from "@/data/home-copy";

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <Container className="flex min-h-14 flex-col justify-center gap-3 py-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="group inline-flex items-baseline gap-2 text-ink">
            <span className="text-[15px] font-semibold transition group-hover:text-slate-700">
              <LocalizedText text={homeCopy.brand.primary} />
            </span>
            <span className="text-xs text-muted">
              <LocalizedText text={homeCopy.brand.secondary} />
            </span>
          </Link>
          <div className="md:hidden">
            <LanguageToggle />
          </div>
        </div>
        <div className="flex items-center justify-between gap-3">
          <nav
            aria-label="Main navigation"
            className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-slate-600"
          >
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-slate-600 transition hover:text-slate-950">
                <LocalizedText text={item.label} />
              </Link>
            ))}
          </nav>
          <div className="hidden md:block">
            <LanguageToggle />
          </div>
        </div>
      </Container>
    </header>
  );
}
