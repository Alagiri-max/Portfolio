"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState("");
  const full = "$ initializing portfolio...";

  useEffect(() => {
    let i = 0;
    const typeInterval = setInterval(() => {
      i++;
      setText(full.slice(0, i));
      if (i >= full.length) clearInterval(typeInterval);
    }, 35);

    const timeout = setTimeout(() => setLoading(false), 1400);
    return () => {
      clearInterval(typeInterval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
        >
          <div className="font-mono text-accent text-lg">
            {text}
            <span className="animate-blink">_</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
