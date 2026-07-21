import { Reveal } from "./Reveal";
import { education, profile } from "@/lib/data";
import { Mail, Phone, MapPin, GraduationCap, ArrowUpRight } from "lucide-react";
import { Linkedin, Instagram } from "./BrandIcons";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
        {/* Contact CTA */}
        <Reveal>
          <div className="flex h-full flex-col justify-between rounded-3xl border border-border bg-gradient-to-br from-surface to-background p-8">
            <div>
              <div className="mb-2 flex items-center gap-3 font-mono text-xs text-accent">
                <span>05</span>
                <span className="h-px w-10 bg-border" />
              </div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Let&apos;s build something together
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                Open to full-stack and AI engineering roles. Have a project or a
                team that needs AI-native delivery? Reach out — I usually reply
                within a day.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex w-fit items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-5 py-2.5 text-sm font-semibold text-background shadow-lg shadow-accent/25 transition-all hover:-translate-y-0.5 hover:shadow-accent/50"
              >
                <Mail size={16} /> {profile.email}
              </a>
              <div className="flex flex-wrap gap-4 text-sm text-muted">
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 hover:text-foreground">
                  <Phone size={14} /> {profile.phone}
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground">
                  <Linkedin size={14} /> LinkedIn <ArrowUpRight size={12} />
                </a>
                <a href={profile.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-foreground">
                  <Instagram size={14} /> Instagram <ArrowUpRight size={12} />
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} /> {profile.location}
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Education */}
        <Reveal delay={0.08}>
          <div className="h-full rounded-3xl border border-border bg-surface/40 p-8">
            <div className="mb-6 flex items-center gap-2 text-sm font-semibold">
              <GraduationCap size={18} className="text-accent" /> Education
            </div>
            <div className="space-y-6">
              {education.map((e) => (
                <div key={e.degree} className="border-l-2 border-border pl-4">
                  <div className="font-mono text-xs text-muted">{e.period}</div>
                  <div className="mt-1 font-semibold">
                    {e.degree}
                    <span className="text-muted"> · {e.field}</span>
                  </div>
                  <div className="mt-0.5 text-sm text-muted">{e.school}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
