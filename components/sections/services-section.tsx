import { services } from "@/lib/site-config";
import { Container } from "@/components/ui/container";
import { FadeInSection } from "@/components/ui/fade-in-section";

export function ServicesSection() {
  return (
    <FadeInSection id="services" className="py-20">
      <Container>
        <div className="mb-10 space-y-4 text-center">
          <p className="text-sm font-semibold text-brand">خدماتنا</p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            كل ما تحتاجه لنجاح مشروع الطاقة
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {services.map((service, idx) => (
            <FadeInSection
              key={service.title}
              delay={idx * 0.08}
              className="rounded-2xl border border-white/10 bg-surface p-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <h3 className="mb-3 text-xl font-semibold text-white">{service.title}</h3>
              <p className="leading-7 text-muted-foreground">{service.description}</p>
            </FadeInSection>
          ))}
        </div>
      </Container>
    </FadeInSection>
  );
}
