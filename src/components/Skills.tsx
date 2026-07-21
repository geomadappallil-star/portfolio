import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { skillGroups, marqueeSkills } from "@/lib/data";

// Cycle accent colors across the category cards for a splash of color.
const accents = [
  { dot: "bg-accent", ring: "hover:border-accent/50", glow: "hover:shadow-[0_0_30px_-12px_var(--color-accent)]" },
  { dot: "bg-accent-2", ring: "hover:border-accent-2/50", glow: "hover:shadow-[0_0_30px_-12px_var(--color-accent-2)]" },
  { dot: "bg-accent-3", ring: "hover:border-accent-3/50", glow: "hover:shadow-[0_0_30px_-12px_var(--color-accent-3)]" },
  { dot: "bg-accent-4", ring: "hover:border-accent-4/50", glow: "hover:shadow-[0_0_30px_-12px_var(--color-accent-4)]" },
];

const half = Math.ceil(marqueeSkills.length / 2);
const rowA = marqueeSkills;
const rowB = [...marqueeSkills.slice(half), ...marqueeSkills.slice(0, half)];

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <SectionHeading
        index="01"
        title="Skills & Toolbox"
        subtitle="A full-stack toolkit spanning modern frontends, distributed backends, and AI-native workflows."
      />

      {/* Two marquee rows scrolling in opposite directions */}
      <div className="marquee-mask mb-12 space-y-3 overflow-hidden">
        <div className="flex w-max animate-marquee gap-3">
          {[...rowA, ...rowA].map((s, i) => (
            <span
              key={i}
              className="whitespace-nowrap rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-muted"
            >
              {s}
            </span>
          ))}
        </div>
        <div className="flex w-max animate-marquee-reverse gap-3">
          {[...rowB, ...rowB].map((s, i) => (
            <span
              key={i}
              className="whitespace-nowrap rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-muted"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, i) => {
          const a = accents[i % accents.length];
          return (
            <Reveal key={group.category} delay={i * 0.05}>
              <div
                className={`h-full rounded-2xl border border-border bg-surface/50 p-5 transition-all duration-300 ${a.ring} ${a.glow}`}
              >
                <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
                  <span className={`h-2 w-2 rounded-full ${a.dot}`} />
                  {group.category}
                </h3>
                <ul className="flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md bg-surface-2 px-2 py-1 text-xs text-muted transition-colors hover:bg-surface-2/60 hover:text-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
