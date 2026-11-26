import Section from "./Section";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";
import { about } from "@/data/portfolio";

export default function About() {
  return (
    <Section id="about" ambient="left">
      <ScrollReveal>
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Engineering excellence in telecom & automation"
          description="A career built on operational reliability, multi-vendor expertise, and practical automation."
        />
      </ScrollReveal>

      <div className="grid gap-12 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-12">
        <div className="hidden lg:block" aria-hidden />
        <div className="max-w-3xl">
          <ScrollReveal delay={100}>
            <div className="space-y-6 text-[1.0625rem] leading-[1.75] text-text-body sm:text-lg">
              {about.paragraphs.map((p, i) => (
                <p key={i} className={i === 0 ? "text-text" : undefined}>
                  {p}
                </p>
              ))}
            </div>
          </ScrollReveal>

        </div>
      </div>
    </Section>
  );
}
