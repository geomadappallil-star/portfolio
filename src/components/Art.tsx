"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Palette, ArrowUpRight } from "lucide-react";
import { Instagram } from "./BrandIcons";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { artworks, artBlurb, profile, type Artwork } from "@/lib/data";

function ArtTile({ art, index }: { art: Artwork; index: number }) {
  const [ok, setOk] = useState(true);

  return (
    <Reveal delay={(index % 3) * 0.06} className="mb-4 break-inside-avoid">
      <motion.figure
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="group relative overflow-hidden rounded-2xl border border-border bg-surface"
      >
        {ok ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={art.src}
            alt={art.title}
            loading="lazy"
            onError={() => setOk(false)}
            className="block w-full transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className={`flex ${art.aspect} w-full items-center justify-center bg-gradient-to-br ${art.tint}`}
          >
            <Palette className="text-foreground/30" size={40} />
          </div>
        )}

        {/* caption overlay */}
        <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-background/90 to-transparent p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <div className="text-sm font-semibold">{art.title}</div>
          <div className="text-xs text-muted">{art.medium}</div>
        </figcaption>
      </motion.figure>
    </Reveal>
  );
}

export function Art() {
  return (
    <section id="art" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <SectionHeading
        index="04"
        title="Beyond Code — Art & Painting"
        subtitle={artBlurb}
      />

      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {artworks.map((art, i) => (
          <ArtTile key={art.title} art={art} index={i} />
        ))}
      </div>

      <Reveal delay={0.1}>
        <a
          href={profile.instagram}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-accent/40 hover:text-accent"
        >
          <Instagram size={16} /> See more on Instagram <ArrowUpRight size={14} />
        </a>
      </Reveal>
    </section>
  );
}
