"use client";
import { motion } from "framer-motion";

export function SectionHeading({
  index,
  filename,
  title,
  subtitle,
}: {
  index: string;
  filename: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mb-10 md:mb-14"
    >
      <div className="flex items-center gap-3 text-xs font-mono text-accent mb-3">
        <span className="opacity-60">{index}</span>
        <span className="h-px flex-1 max-w-8 bg-accent/30" />
        <span className="opacity-70">{filename}</span>
      </div>
      <h2 className="text-3xl md:text-4xl font-mono font-bold tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm md:text-base opacity-60 max-w-2xl">{subtitle}</p>
      )}
    </motion.div>
  );
}
