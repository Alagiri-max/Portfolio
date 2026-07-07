"use client";

import { motion } from "framer-motion";
import { Target, Heart, Sparkles } from "lucide-react";
import { profile, skills } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";

const cards = [
  {
    icon: Target,
    title: "Career Goal",
    body: "Grow into a well-rounded software professional — writing production-quality Python and Java, and contributing to real, shipped products rather than just coursework.",
  },
  {
    icon: Heart,
    title: "What Drives Me",
    body: "I like taking a messy, manual process (student records, resume screening, live scoring) and turning it into a structured system that just works.",
  },
  {
    icon: Sparkles,
    title: "Where I'm Headed",
    body: "Currently deepening my full-stack and AI/ML skills alongside my MCA, with NLP-based tooling (like my resume matcher) as a starting point.",
  },
];

export function About() {
  return (
    <section id="about" className="px-6 md:px-16 py-20 md:py-28 max-w-5xl mx-auto">
      <SectionHeading index="01" filename="about.md" title="About Me" />

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-base md:text-lg leading-relaxed opacity-80 max-w-3xl mb-12"
      >
        {profile.objective}
      </motion.p>

      <div className="grid md:grid-cols-3 gap-5 mb-14">
        {cards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="rounded-xl glass p-6 hover:-translate-y-1 transition-transform duration-300"
          >
            <card.icon className="text-accent mb-3" size={22} />
            <h3 className="font-mono font-semibold mb-2">{card.title}</h3>
            <p className="text-sm opacity-70 leading-relaxed">{card.body}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="font-mono text-sm uppercase tracking-widest opacity-50 mb-4">
          Strengths
        </h3>
        <div className="flex flex-wrap gap-2.5">
          {skills.soft.map((s) => (
            <span
              key={s}
              className="px-4 py-2 rounded-full border border-black/10 dark:border-white/10 font-mono text-sm hover:border-accent/60 hover:text-accent transition-colors"
            >
              {s}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
