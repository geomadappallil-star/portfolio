"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { profile, stats } from "@/lib/data";
import { Counter } from "./Counter";

export function Hero() {
  const [src, setSrc] = useState(profile.photo);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(500px circle at ${mx}px ${my}px, rgba(56,224,176,0.12), transparent 45%)`;

  return (
    <section
      id="home"
      className="hero-glow relative overflow-hidden pt-32 pb-20"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
    >
      <motion.div
        aria-hidden
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 z-0 hidden md:block"
      />
      <div className="grid-bg pointer-events-none absolute inset-0 z-0" />
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[1.4fr_1fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 text-xs text-muted"
          >
            <span className="ping-ring relative h-2 w-2 rounded-full bg-accent" />
            Available for new opportunities
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl"
          >
            Hi, I&apos;m {profile.name.split(" ")[0]}.
            <br />
            <span className="text-gradient">{profile.title}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.tagline} I specialize in AI-driven development — multi-agent
            systems, RAG pipelines, and production microservices on AWS.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-5 py-2.5 text-sm font-semibold text-background shadow-lg shadow-accent/25 transition-all hover:-translate-y-0.5 hover:shadow-accent/50"
            >
              Get in touch <ArrowUpRight size={16} />
            </a>
            <a
              href={profile.cv}
              download
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
            >
              <Download size={16} /> Download CV
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 flex items-center gap-2 text-sm text-muted"
          >
            <MapPin size={15} /> {profile.location}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative mx-auto w-full max-w-xs"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-accent/30 via-accent-3/20 to-accent-2/25 blur-2xl" />
            <div className="overflow-hidden rounded-3xl border border-border bg-surface p-1.5">
              <div className="overflow-hidden rounded-[1.35rem]">
                <Image
                  src={src}
                  onError={() => setSrc("/profile.svg")}
                  alt={profile.name}
                  width={480}
                  height={600}
                  priority
                  unoptimized
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border px-0 sm:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="group bg-background px-5 py-6 text-center transition-colors hover:bg-surface/40"
          >
            <div className="text-2xl font-bold text-gradient">
              <Counter value={s.value} />
            </div>
            <div className="mt-1 text-xs text-muted">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
