import Image from "next/image";
import { projects } from "@/lib/site-config";
import { Container } from "@/components/ui/container";
import { FadeInSection } from "@/components/ui/fade-in-section";

export function ProjectsSection() {
  return (
    <FadeInSection id="projects" className="py-20">
      <Container>
        <div className="mb-10 space-y-4 text-center">
          <p className="text-sm font-semibold text-accent">أعمال مختارة</p>
          <h2 className="text-3xl font-bold text-white sm:text-4xl">نتائج فعلية من مشاريعنا</h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {projects.map((project, idx) => (
            <FadeInSection
              key={project.title}
              delay={idx * 0.08}
              className="group rounded-2xl border border-white/10 bg-surface-muted p-6 transition-all duration-300 hover:border-accent/50"
            >
              <div className="mb-4 overflow-hidden rounded-xl border border-white/10">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={640}
                  height={360}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-white">{project.title}</h3>
              <p className="mb-5 leading-7 text-muted-foreground">{project.summary}</p>
              <div className="inline-flex rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-brand transition-colors duration-300 group-hover:bg-brand/20">
                {project.metric}
              </div>
            </FadeInSection>
          ))}
        </div>
      </Container>
    </FadeInSection>
  );
}
