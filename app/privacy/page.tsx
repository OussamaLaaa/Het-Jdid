import { Container } from "@/components/ui/container";

export const metadata = {
  title: "سياسة الخصوصية",
};

export default function PrivacyPage() {
  return (
    <main className="py-20">
      <Container className="space-y-6 leading-8 text-muted-foreground">
        <h1 className="text-3xl font-bold text-white">سياسة الخصوصية</h1>
        <p>
          نلتزم بحماية بياناتك الشخصية، ويتم استخدام المعلومات فقط للتواصل، تقديم العروض، وتحسين
          تجربة الموقع.
        </p>
        <p>يمكنك طلب تعديل أو حذف بياناتك في أي وقت عبر البريد: contact@het-jdid.tn.</p>
      </Container>
    </main>
  );
}
