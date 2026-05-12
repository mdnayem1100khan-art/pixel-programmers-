"use client";

import { motion } from "framer-motion";

export default function Transition() {
  return (
    <section className="grain relative flex w-full items-center justify-center overflow-hidden bg-white px-6 py-36 sm:py-44">
      <div
        aria-hidden
        className="orb pulse-soft left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 bg-[#a855f7]/22"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0)_0%,rgba(255,255,255,0.75)_70%,white_100%)]"
      />

      <div className="relative z-10 flex flex-col items-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-[11px] font-medium uppercase tracking-[0.4em] text-[#a855f7]"
        >
          / a pause
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1.1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="font-bn mt-8 max-w-3xl text-balance text-[clamp(2rem,5.5vw,4.4rem)] font-extrabold leading-[1.1] tracking-tight"
        >
          সমস্যাগুলো বাস্তব।
          <br />
          <span className="text-[#a855f7]">কিন্তু সমাধানও সম্ভব।</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14"
        >
          <a
            href="#solutions"
            className="group relative inline-flex items-center gap-3 rounded-full bg-black px-8 py-4 text-[13.5px] font-medium tracking-tight text-white transition-all duration-500 hover:shadow-[0_0_60px_-6px_rgba(168,85,247,0.85)]"
          >
            <span
              aria-hidden
              className="absolute inset-0 rounded-full ring-1 ring-[#a855f7]/40 transition-all duration-700 group-hover:ring-[#a855f7]/80 group-hover:ring-[3px]"
            />
            <span className="font-bn">সমাধান দেখুন</span>
            <span className="text-[#c084fc] transition-transform duration-500 group-hover:translate-x-1">
              →
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
