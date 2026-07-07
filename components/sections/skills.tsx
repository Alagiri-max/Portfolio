"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";

const groups = [
  { key: "languages", label: "Programming Languages", items: skills.languages },
  { key: "web", label: "Web Technologies", items: skills.web },
  { key: "databases", label: "Databases", items: skills.databases },
  { key: "aiMl", label: "AI & Machine Learning", items: skills.aiMl },
  { key: "tools", label: "Tools & Version Control", items: skills.tools },
];

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1.5 font-mono text-xs">
        <span className="opacity-80">{name}</span>
        <span className="text-accent">{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-accent to-accent2"
        />
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="px-6 md:px-16 py-20 md:py-28 max-w-5xl mx-auto">
      <SectionHeading
        index="02"
        filename="skills.json"
        title="Skills"
        subtitle="Grounded in Python and Java, with MySQL for data and growing exposure to NLP-driven tooling."
      />

      <div className="grid md:grid-cols-2 gap-8">
        {groups.map((group, gi) => (
          <motion.div
            key={group.key}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: gi * 0.05 }}
            className="rounded-xl glass p-6"
          >
            <h3 className="font-mono text-sm uppercase tracking-widest text-accent mb-5">
              {group.label}
            </h3>
            {group.items.map((item, i) => (
              <SkillBar key={item.name} name={item.name} level={item.level} delay={i * 0.08} />
            ))}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
