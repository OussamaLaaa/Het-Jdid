import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { FadeInSection } from "@/components/ui/fade-in-section";

export function CtaSection() {
  return (
    <FadeInSection id="contact" className="py-20">
      <Container>
        <div className="rounded-3xl border border-white/10 bg-gradient-to-l from-brand/20 to-accent/10 p-8 text-center shadow-[0_20px_70px_rgba(0,0,0,0.25)] sm:p-12">
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
            جاهز لتحديث منظومتك الطاقية؟
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
            دع فريقنا يبني لك خطة تنفيذ واضحة من الدراسة حتى التشغيل والمتابعة مع مؤشرات أداء دقيقة.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="mailto:contact@het-jdid.tn" eventName="quote_request_click">
              طلب عرض سعر
            </Button>
            <Button href="tel:+21670000000" variant="ghost" eventName="phone_cta_click">
              +216 70 000 000
            </Button>
          </div>
        </div>
      </Container>
    </FadeInSection>
  );
}
