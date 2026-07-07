"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github, MapPin, Send, CheckCircle2 } from "lucide-react";
import { profile } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
  name: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email"),
  subject: z.string().min(3, "Add a short subject"),
  message: z.string().min(10, "Message should be at least 10 characters"),
});

type ContactForm = z.infer<typeof contactSchema>;

const contactLinks = [
  { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { icon: Linkedin, label: "LinkedIn", href: profile.linkedin },
  { icon: Github, label: "GitHub", href: profile.github },
  { icon: MapPin, label: profile.location, href: null },
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactForm) => {
    const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
    const subject = encodeURIComponent(data.subject);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="px-6 md:px-16 py-20 md:py-28 max-w-5xl mx-auto">
      <SectionHeading
        index="07"
        filename="contact.tsx"
        title="Let's Talk"
        subtitle="Open to internships, entry-level software roles, and interesting collaborations."
      />

      <div className="grid md:grid-cols-5 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="md:col-span-2 space-y-3"
        >
          {contactLinks.map((item) => {
            const content = (
              <div className="rounded-xl glass p-4 flex items-center gap-3 hover:border-accent/50 transition-colors">
                <item.icon size={18} className="text-accent flex-shrink-0" />
                <span className="text-sm font-mono opacity-80 break-all">{item.label}</span>
              </div>
            );
            return item.href ? (
              <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer">
                {content}
              </a>
            ) : (
              <div key={item.label}>{content}</div>
            );
          })}
        </motion.div>

        <motion.form
          onSubmit={handleSubmit(onSubmit)}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="md:col-span-3 rounded-xl glass p-6 md:p-8 space-y-4"
          noValidate
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="font-mono text-xs opacity-60 mb-1.5 block">Name</label>
              <input
                {...register("name")}
                className={cn(
                  "w-full rounded-lg bg-black/[0.03] dark:bg-white/[0.04] border px-3.5 py-2.5 text-sm focus-ring outline-none",
                  errors.name ? "border-red-400/60" : "border-black/10 dark:border-white/10"
                )}
                placeholder="Your name"
              />
              {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="font-mono text-xs opacity-60 mb-1.5 block">Email</label>
              <input
                {...register("email")}
                className={cn(
                  "w-full rounded-lg bg-black/[0.03] dark:bg-white/[0.04] border px-3.5 py-2.5 text-sm focus-ring outline-none",
                  errors.email ? "border-red-400/60" : "border-black/10 dark:border-white/10"
                )}
                placeholder="you@example.com"
              />
              {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>}
            </div>
          </div>

          <div>
            <label className="font-mono text-xs opacity-60 mb-1.5 block">Subject</label>
            <input
              {...register("subject")}
              className={cn(
                "w-full rounded-lg bg-black/[0.03] dark:bg-white/[0.04] border px-3.5 py-2.5 text-sm focus-ring outline-none",
                errors.subject ? "border-red-400/60" : "border-black/10 dark:border-white/10"
              )}
              placeholder="Internship opportunity"
            />
            {errors.subject && <p className="text-xs text-red-400 mt-1">{errors.subject.message}</p>}
          </div>

          <div>
            <label className="font-mono text-xs opacity-60 mb-1.5 block">Message</label>
            <textarea
              {...register("message")}
              rows={4}
              className={cn(
                "w-full rounded-lg bg-black/[0.03] dark:bg-white/[0.04] border px-3.5 py-2.5 text-sm focus-ring outline-none resize-none",
                errors.message ? "border-red-400/60" : "border-black/10 dark:border-white/10"
              )}
              placeholder="Tell me a bit about the role or project..."
            />
            {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message.message}</p>}
          </div>

          <Button type="submit" variant="primary" disabled={isSubmitting} className="w-full sm:w-auto">
            {submitted ? (
              <>
                <CheckCircle2 size={16} /> Opening your mail app…
              </>
            ) : (
              <>
                <Send size={16} /> Send Message
              </>
            )}
          </Button>
          <p className="text-[11px] opacity-40 font-mono">
            This opens your email client with the message pre-filled — there&apos;s no backend attached yet.
          </p>
        </motion.form>
      </div>
    </section>
  );
}
