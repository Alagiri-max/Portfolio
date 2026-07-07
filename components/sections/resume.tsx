"use client";

import { motion } from "framer-motion";
import { Download, FileText } from "lucide-react";
import { profile } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";

export function Resume() {
  return (
    <section id="resume" className="px-6 md:px-16 py-20 md:py-28 max-w-5xl mx-auto">
      <SectionHeading index="06" filename="resume.pdf" title="Resume" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-2xl glass p-8 md:p-12 flex flex-col md:flex-row items-center gap-8"
      >
        <div className="h-28 w-22 md:h-36 md:w-28 rounded-lg bg-gradient-to-br from-accent/20 to-accent2/20 flex items-center justify-center flex-shrink-0">
          <FileText size={40} className="text-accent" />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h3 className="font-mono font-bold text-lg mb-2">Alagiri_K_Resume.pdf</h3>
          <p className="text-sm opacity-70 mb-5 max-w-md">
            Full details on education, projects, internship, and technical
            skills — same document used to build this page.
          </p>
          <Button
            variant="primary"
            onClick={() => {
              const link = document.createElement("a");
              link.href = profile.resumeFile;
              link.download = "Alagiri_K_Resume.pdf";
              link.click();
            }}
          >
            <Download size={16} /> Download Resume
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
