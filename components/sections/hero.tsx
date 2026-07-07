"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Download, ArrowDown } from "lucide-react";
import { profile, heroLines, heroOutput } from "@/lib/data";
import { Button } from "@/components/ui/button";

export function Hero() {
  const [linesShown, setLinesShown] = useState(0);
  const [outputShown, setOutputShown] = useState(false);

  useEffect(() => {
    if (linesShown < heroLines.length) {
      const t = setTimeout(() => setLinesShown((v) => v + 1), 220);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setOutputShown(true), 400);
      return () => clearTimeout(t);
    }
  }, [linesShown]);

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center px-6 md:px-16 pt-20 pb-16 relative overflow-hidden dot-grid"
    >
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-20 w-96 h-96 bg-accent2/10 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto w-full relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 flex items-center gap-3"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-widest opacity-60">
            Open to internships & software roles
          </span>
        </motion.div>

        {/* Editor window */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="rounded-2xl glass shadow-2xl overflow-hidden"
        >
          <div className="flex items-center gap-2 px-4 py-3 border-b border-black/10 dark:border-ink-border">
            <span className="h-3 w-3 rounded-full bg-red-400/70" />
            <span className="h-3 w-3 rounded-full bg-accent/70" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/70" />
            <span className="ml-3 font-mono text-xs opacity-50">intro.py</span>
          </div>
          <div className="p-6 md:p-8 font-mono text-sm md:text-base leading-relaxed min-h-[280px]">
            {heroLines.slice(0, linesShown).map((line, i) => (
              <div key={i} className="whitespace-pre">
                <span className="opacity-30 select-none mr-4">{String(i + 1).padStart(2, "0")}</span>
                <span
                  className={
                    line.trim().startsWith("#")
                      ? "opacity-40"
                      : line.includes("class") || line.includes("def")
                      ? "text-accent2"
                      : "opacity-90"
                  }
                >
                  {line}
                </span>
              </div>
            ))}
            {outputShown && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-4 pt-4 border-t border-black/10 dark:border-ink-border text-accent"
              >
                <span className="opacity-40 select-none mr-2">›</span>
                {heroOutput}
                <span className="animate-blink ml-1">|</span>
              </motion.div>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10"
        >
          <h1 className="text-3xl md:text-5xl font-mono font-bold tracking-tight">
            Hi, I&apos;m <span className="gradient-text">{profile.name}</span>
          </h1>
          <p className="mt-4 text-base md:text-lg opacity-70 max-w-2xl">
            {profile.title} · {profile.subtitle}. I build practical software —
            from desktop management systems to AI-assisted tools — and I&apos;m
            looking for a team to grow with.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              variant="primary"
              size="md"
              onClick={() => {
                const link = document.createElement("a");
                link.href = profile.resumeFile;
                link.download = "Alagiri_K_Resume.pdf";
                link.click();
              }}
            >
              <Download size={16} /> Download Resume
            </Button>
            <Button
              variant="outline"
              size="md"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              <Mail size={16} /> Contact Me
            </Button>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              <Button variant="ghost" size="md">
                <Github size={16} /> GitHub
              </Button>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <Button variant="ghost" size="md">
                <Linkedin size={16} /> LinkedIn
              </Button>
            </a>
          </div>
        </motion.div>
      </div>

      <motion.button
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-50 hover:opacity-90 focus-ring rounded-full p-2"
      >
        <ArrowDown size={20} />
      </motion.button>
    </section>
  );
}
