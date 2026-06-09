import Link from "next/link";
import { Container } from "@/components/ui/container";
import { navLinks } from "@/lib/site-config";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050914]/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link href="/" className="text-sm font-bold text-white sm:text-base">
          هت الجديد للطاقة
        </Link>
        <nav className="flex items-center gap-5 text-sm text-muted-foreground">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}
