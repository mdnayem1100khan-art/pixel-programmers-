"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  eyebrow?: string;
  title: string;
  body: string;
  number?: string;
};

export default function Modal({
  open,
  onClose,
  eyebrow,
  title,
  body,
  number,
}: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.documentElement.classList.add("no-scroll");
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("no-scroll");
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center px-4 sm:px-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.button
            aria-label="Close"
            onClick={onClose}
            className="absolute inset-0 bg-white/70 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-black/[0.06] bg-white shadow-[0_50px_120px_-30px_rgba(168,85,247,0.35),0_30px_60px_-30px_rgba(0,0,0,0.15)]"
          >
            {/* glow edge */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-3xl"
              style={{
                background:
                  "radial-gradient(120% 60% at 50% 0%, rgba(168,85,247,0.12) 0%, transparent 60%)",
              }}
            />
            <div className="relative p-10 sm:p-14">
              <div className="flex items-start justify-between gap-6">
                <div className="flex items-baseline gap-4">
                  {number && (
                    <span className="text-xs font-medium tracking-[0.3em] text-[#a855f7]">
                      {number}
                    </span>
                  )}
                  {eyebrow && (
                    <span className="font-bn text-xs font-medium tracking-tight text-black/40">
                      {eyebrow}
                    </span>
                  )}
                </div>
                <button
                  onClick={onClose}
                  aria-label="Close dialog"
                  className="group inline-flex size-9 items-center justify-center rounded-full border border-black/10 text-black/60 transition-all hover:border-[#a855f7]/40 hover:text-black"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M1 1l12 12M13 1L1 13"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>

              <h3
                id="modal-title"
                className="font-bn mt-6 text-[clamp(1.7rem,3vw,2.4rem)] font-bold leading-[1.2] tracking-tight text-black"
              >
                {title}
              </h3>

              <p className="font-bn mt-6 max-w-xl text-[clamp(1rem,1.3vw,1.1rem)] leading-[1.8] text-black/65">
                {body}
              </p>

              <div className="mt-10 h-px w-full bg-gradient-to-r from-[#a855f7]/30 via-black/5 to-transparent" />

              <div className="mt-6 flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.3em] text-black/35">
                  Beyond GPA
                </span>
                <button
                  onClick={onClose}
                  className="text-[12.5px] font-medium tracking-tight text-black/70 hover:text-[#a855f7] transition-colors"
                >
                  Close →
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
