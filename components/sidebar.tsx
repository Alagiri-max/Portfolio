"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FolderTree, Moon, Sun, Menu, X } from "lucide-react";
import { nav, profile } from "@/lib/data";
import { useTheme } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const [active, setActive] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const sections = nav
      .map((n) => document.getElementById(n.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col fixed left-0 top-0 h-screen w-64 border-r border-black/10 dark:border-ink-border z-40 bg-paper-surface/80 dark:bg-ink-surface/80 backdrop-blur-xl">
        <div className="px-5 py-6 flex items-center gap-2 border-b border-black/10 dark:border-ink-border">
          <FolderTree size={16} className="text-accent" />
          <span className="font-mono text-xs tracking-wide opacity-70">
            alagiri-k / portfolio
          </span>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-0.5 overflow-y-auto">
          {nav.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={cn(
                "w-full text-left px-3 py-2 rounded-md font-mono text-sm transition-colors flex items-center gap-2 focus-ring",
                active === item.id
                  ? "bg-accent/10 text-accent border-l-2 border-accent pl-[10px]"
                  : "opacity-60 hover:opacity-100 hover:bg-black/[0.03] dark:hover:bg-white/[0.04]"
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="px-5 py-4 border-t border-black/10 dark:border-ink-border flex items-center justify-between">
          <span className="font-mono text-[11px] opacity-50">v1.0.0</span>
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-md hover:bg-black/[0.05] dark:hover:bg-white/[0.06] focus-ring"
          >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 bg-paper-surface/90 dark:bg-ink-surface/90 backdrop-blur-xl border-b border-black/10 dark:border-ink-border">
        <span className="font-mono text-xs opacity-70">{profile.initials}/portfolio</span>
        <div className="flex items-center gap-1">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-md hover:bg-black/[0.05] dark:hover:bg-white/[0.06] focus-ring"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="p-2 rounded-md hover:bg-black/[0.05] dark:hover:bg-white/[0.06] focus-ring"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden fixed top-[52px] left-0 right-0 z-40 bg-paper-surface dark:bg-ink-surface border-b border-black/10 dark:border-ink-border px-4 py-3 space-y-1"
        >
          {nav.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={cn(
                "w-full text-left px-3 py-2.5 rounded-md font-mono text-sm",
                active === item.id ? "bg-accent/10 text-accent" : "opacity-70"
              )}
            >
              {item.label}
            </button>
          ))}
        </motion.div>
      )}
    </>
  );
}
