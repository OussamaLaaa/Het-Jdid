import { Container } from "@/components/ui/container";

export const metadata = {
  title: "الشروط والأحكام",
};

export default function TermsPage() {
  return (
    <main className="py-20">
      <Container className="space-y-6 leading-8 text-muted-foreground">
        <h1 className="text-3xl font-bold text-white">الشروط والأحكام</h1>
        <p>
          باستخدامك هذا الموقع، فإنك توافق على استخدام المحتوى لأغراض تعريفية، وعدم إعادة النشر بدون
          إذن كتابي.
        </p>
        <p>جميع العروض والأسعار التقديرية تخضع للدراسة الفنية النهائية قبل التعاقد.</p>
      </Container>
    </main>
  );
}
