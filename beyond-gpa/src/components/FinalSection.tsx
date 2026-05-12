"use client";

import { motion } from "framer-motion";

export default function FinalSection() {
  return (
    <section className="grain relative flex w-full items-center justify-center overflow-hidden bg-white px-6 py-40 sm:py-52">
      <div
        aria-hidden
        className="orb left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 bg-[#a855f7]/12"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0)_0%,rgba(255,255,255,0.6)_70%,white_100%)]"
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-bn text-balance text-[clamp(2.2rem,6.5vw,5.2rem)] font-extrabold leading-[1.08] tracking-[-0.02em]"
        >
          বাংলাদেশের ভবিষ্যৎ
          <br />
          শুধু{" "}
          <span className="relative inline-block">
            <span className="relative z-10 text-[#a855f7]">GPA</span>
            <span
              aria-hidden
              className="absolute inset-x-0 -bottom-1 h-4 bg-[#a855f7]/20 blur-md"
            />
          </span>{" "}
          দিয়ে তৈরি হবে না।
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-bn mt-10 max-w-2xl text-balance text-[clamp(1.05rem,1.6vw,1.3rem)] leading-[1.75] text-black/55"
        >
          এটা তৈরি হবে দক্ষতা, দিকনির্দেশনা এবং সুযোগ দিয়ে।
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16"
        >
          <a
            href="#solutions"
            className="group relative inline-flex items-center gap-3 rounded-full bg-black px-9 py-4 text-[13.5px] font-medium tracking-tight text-white transition-all duration-500 hover:shadow-[0_0_60px_-6px_rgba(168,85,247,0.9)]"
          >
            <span
              aria-hidden
              className="absolute inset-0 rounded-full ring-1 ring-[#a855f7]/40 transition-all duration-500 group-hover:ring-[#a855f7]/90 group-hover:ring-[3px]"
            />
            Start Thinking Differently
            <span className="text-[#c084fc] transition-transform duration-500 group-hover:translate-x-1">
              →
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
