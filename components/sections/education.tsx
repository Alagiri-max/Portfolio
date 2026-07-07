"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { education } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";

export function Education() {
  return (
    <section id="education" className="px-6 md:px-16 py-20 md:py-28 max-w-5xl mx-auto">
      <SectionHeading index="04" filename="education.log" title="Education" />

      <div className="relative pl-8">
        <div className="absolute left-[9px] top-2 bottom-2 w-px bg-gradient-to-b from-accent via-accent2 to-transparent" />

        {education.map((item, i) => (
          <motion.div
            key={item.degree}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative mb-10 last:mb-0"
          >
            <span className="absolute -left-8 top-1 h-5 w-5 rounded-full bg-ink dark:bg-ink border-2 border-accent flex items-center justify-center">
              <GraduationCap size={10} className="text-accent" />
            </span>

            <div className="rounded-xl glass p-5 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="font-mono font-bold text-base md:text-lg">{item.degree}</h3>
                <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-accent/10 text-accent">
                  {item.duration}
                </span>
              </div>
              <p className="text-sm opacity-70">{item.institution}</p>
              <div className="flex items-center gap-4 mt-3 text-xs opacity-60 font-mono">
                <span className="flex items-center gap-1">
                  <MapPin size={12} /> {item.location}
                </span>
                <span>
                  {item.scoreLabel}: <span className="text-accent2">{item.score}</span>
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
