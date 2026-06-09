import Link from "next/link";
import { Container } from "@/components/ui/container";

export function FooterSection() {
  return (
    <footer className="border-t border-white/10 py-8">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} هت الجديد. جميع الحقوق محفوظة.</p>
        <div className="flex items-center gap-4">
          <Link href="/privacy" className="hover:text-white">
            سياسة الخصوصية
          </Link>
          <Link href="/terms" className="hover:text-white">
            الشروط والأحكام
          </Link>
        </div>
      </Container>
    </footer>
  );
}
