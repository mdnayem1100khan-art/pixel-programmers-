"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="top"
      className="grain relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-white px-6 pt-32 pb-24 sm:px-10"
    >
      {/* ambient orbs */}
      <div
        aria-hidden
        className="orb orb-anim left-1/2 top-[18%] -translate-x-1/2 h-[520px] w-[520px] bg-[#a855f7]/25"
      />
      <div
        aria-hidden
        className="orb left-[10%] bottom-[10%] h-[280px] w-[280px] bg-[#c084fc]/15"
        style={{ animation: "orb-drift 22s ease-in-out infinite 2s" }}
      />
      <div
        aria-hidden
        className="orb right-[8%] top-[30%] h-[220px] w-[220px] bg-[#a855f7]/10"
        style={{ animation: "orb-drift 26s ease-in-out infinite 4s" }}
      />

      {/* depth gradient */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0)_0%,rgba(255,255,255,0.85)_70%,white_100%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-bn text-[13px] sm:text-sm font-medium tracking-[0.02em] text-black/55"
        >
          বাংলাদেশের শিক্ষার্থীদের বাস্তবতা
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-bn mt-8 max-w-4xl text-balance text-[clamp(2.4rem,7vw,5.8rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-black"
        >
          আমরা ভবিষ্যতের জন্য না,
          <br />
          <span className="relative inline-block">
            <span className="relative z-10">পরীক্ষার জন্য পড়ছি।</span>
            <span
              aria-hidden
              className="absolute inset-x-0 -bottom-1 h-[14px] bg-[#a855f7]/15 blur-sm"
            />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-bn mt-8 max-w-2xl text-balance text-[clamp(1rem,1.6vw,1.2rem)] leading-[1.7] text-black/60"
        >
          শেখার পথটা অনেক আগেই পরিবর্তন হয়ে গেছে।
          <br />
          কিন্তু আমাদের সিস্টেম এখনও একই জায়গায় দাঁড়িয়ে আছে।
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 flex items-center gap-4"
        >
          <a
            href="#problems"
            className="group relative inline-flex items-center gap-2 rounded-full border border-[#a855f7]/35 bg-white px-7 py-3.5 text-[13.5px] font-medium tracking-tight text-black transition-all duration-500 hover:border-[#a855f7]/70 hover:shadow-[0_0_40px_-6px_rgba(168,85,247,0.55)]"
          >
            <span>Explore Problems</span>
            <span className="text-[#a855f7] transition-transform duration-500 group-hover:translate-x-1">
              →
            </span>
          </a>
        </motion.div>
      </div>

      {/* scroll hint */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-black/35">
          scroll
        </span>
        <div className="relative h-10 w-px overflow-hidden">
          <div className="absolute inset-0 scroll-line" />
          <div className="absolute left-1/2 -translate-x-1/2 size-1 rounded-full bg-[#a855f7] scroll-dot" />
        </div>
      </div>
    </section>
  );
}
