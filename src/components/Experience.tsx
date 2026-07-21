import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { experiences } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <SectionHeading
        index="02"
        title="Experience"
        subtitle="5+ years shipping production software across enterprise, healthcare, and telecom."
      />

      <div className="relative">
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border md:left-[calc(9rem+7px)]" />
        <div className="space-y-10">
          {experiences.map((exp, i) => (
            <Reveal key={exp.company + exp.period} delay={i * 0.05}>
              <div className="relative grid gap-4 pl-8 md:grid-cols-[9rem_1fr] md:gap-8 md:pl-0">
                <div className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-accent bg-background md:left-[calc(9rem)]" />
                <div className="font-mono text-xs text-muted md:text-right">
                  {exp.period}
                </div>
                <div className="rounded-2xl border border-border bg-surface/50 p-5">
                  <h3 className="text-base font-semibold">{exp.role}</h3>
                  <p className="mt-0.5 text-sm text-accent">{exp.company}</p>
                  <p className="mt-0.5 text-xs text-muted">{exp.location}</p>
                  <ul className="mt-4 space-y-2">
                    {exp.points.map((p, j) => (
                      <li key={j} className="flex gap-2.5 text-sm text-muted">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span className="leading-relaxed">{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
