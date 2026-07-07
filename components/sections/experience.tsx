"use client";

import { motion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import { experience } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";

export function Experience() {
  return (
    <section id="experience" className="px-6 md:px-16 py-20 md:py-28 max-w-5xl mx-auto">
      <SectionHeading index="05" filename="experience.log" title="Experience" />

      <div className="relative pl-8">
        <div className="absolute left-[9px] top-2 bottom-2 w-px bg-gradient-to-b from-accent2 via-accent to-transparent" />

        {experience.map((item, i) => (
          <motion.div
            key={item.role}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative mb-10 last:mb-0"
          >
            <span className="absolute -left-8 top-1 h-5 w-5 rounded-full bg-ink dark:bg-ink border-2 border-accent2 flex items-center justify-center">
              <Briefcase size={10} className="text-accent2" />
            </span>

            <div className="rounded-xl glass p-5 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="font-mono font-bold text-base md:text-lg">{item.role}</h3>
                <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-accent2/10 text-accent2">
                  {item.duration}
                </span>
              </div>
              <p className="text-sm opacity-70 flex items-center gap-1 mb-3">
                {item.organization}
                <span className="opacity-40">·</span>
                <span className="flex items-center gap-1 opacity-60">
                  <MapPin size={12} /> {item.location}
                </span>
              </p>
              <ul className="space-y-1.5">
                {item.points.map((p) => (
                  <li key={p} className="text-sm opacity-70 flex gap-2">
                    <span className="text-accent">›</span> {p}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
