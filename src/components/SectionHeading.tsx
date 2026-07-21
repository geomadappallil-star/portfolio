"use client";

import { motion } from "motion/react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  index,
  title,
  subtitle,
}: {
  index: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <Reveal>
      <div className="mb-10">
        <div className="mb-2 flex items-center gap-3 font-mono text-xs">
          <span className="text-gradient font-semibold">{index}</span>
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="h-px w-16 origin-left bg-gradient-to-r from-accent via-accent-3 to-accent-2"
          />
        </div>
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
        {subtitle && <p className="mt-2 max-w-2xl text-sm text-muted">{subtitle}</p>}
      </div>
    </Reveal>
  );
}
