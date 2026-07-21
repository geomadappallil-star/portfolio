import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { SpotlightCard } from "./SpotlightCard";
import { projects } from "@/lib/data";
import { Sparkles } from "lucide-react";

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <SectionHeading
        index="03"
        title="Selected Projects"
        subtitle="A mix of AI-native platforms, microservice re-architectures, and cloud products."
      />

      <div className="grid gap-4 md:grid-cols-3">
        {featured.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.06} className="h-full">
            <SpotlightCard className="gradient-border h-full rounded-2xl">
              <article className="flex h-full flex-col rounded-2xl border border-border bg-surface/50 p-6 transition-colors hover:border-transparent">
                <div className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-[11px] font-medium text-accent">
                  <Sparkles size={12} /> Featured
                </div>
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {p.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-md bg-surface-2 px-2 py-1 text-xs text-muted"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.04}>
            <article className="group flex h-full flex-col rounded-2xl border border-border bg-surface/30 p-5 transition-all hover:-translate-y-1 hover:border-accent/40">
              <h3 className="text-base font-semibold">{p.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {p.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <li
                    key={t}
                    className="rounded-md bg-surface-2 px-2 py-1 text-[11px] text-muted"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
