"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Vision() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // present (left) fades out, future (right) fades in as you scroll
  const leftOpacity = useTransform(scrollYProgress, [0.1, 0.55], [1, 0.15]);
  const leftX = useTransform(scrollYProgress, [0.1, 0.6], [0, -40]);
  const rightOpacity = useTransform(scrollYProgress, [0.35, 0.7], [0.2, 1]);
  const rightX = useTransform(scrollYProgress, [0.3, 0.7], [40, 0]);

  // background morph
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section
      id="vision"
      ref={ref}
      className="relative w-full overflow-hidden bg-white px-6 py-32 sm:px-10 sm:py-44"
    >
      <motion.div
        aria-hidden
        style={{ y: bgY }}
        className="absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_50%,rgba(168,85,247,0.06)_0%,transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-20 flex flex-col items-start gap-3">
          <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#a855f7]">
            / Vision
          </span>
          <h2 className="font-bn max-w-3xl text-[clamp(2rem,4.2vw,3.4rem)] font-bold leading-[1.15] tracking-tight">
            বর্তমান থেকে ভবিষ্যৎ —{" "}
            <span className="text-black/55">এক প্রজন্মের সিদ্ধান্ত।</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-0">
          <motion.div
            style={{ opacity: leftOpacity, x: leftX }}
            className="md:border-r md:border-black/[0.06] md:pr-12"
          >
            <span className="text-[11px] font-medium uppercase tracking-[0.4em] text-black/40">
              বর্তমান
            </span>
            <h3 className="font-bn mt-5 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-tight">
              মুখস্থ, পরীক্ষা,
              <br />
              পুনরাবৃত্তি।
            </h3>
            <p className="font-bn mt-8 max-w-md text-[clamp(1rem,1.3vw,1.1rem)] leading-[1.8] text-black/55">
              আমরা শিখছি কেবল উত্তর দিতে।
              <br />
              কিন্তু প্রশ্ন করতে শেখা হয়নি।
            </p>
            <ul className="mt-10 space-y-3 text-[13.5px] text-black/45">
              {[
                "একক পথ",
                "একই উত্তর",
                "একই পরিণতি",
              ].map((t) => (
                <li key={t} className="font-bn flex items-center gap-3">
                  <span className="inline-block size-1 rounded-full bg-black/30" />
                  {t}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            style={{ opacity: rightOpacity, x: rightX }}
            className="md:pl-12"
          >
            <span className="text-[11px] font-medium uppercase tracking-[0.4em] text-[#a855f7]">
              ভবিষ্যৎ
            </span>
            <h3 className="font-bn mt-5 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] tracking-tight">
              বোঝা, প্রয়োগ,
              <br />
              <span className="relative inline-block">
                সৃষ্টি।
                <span
                  aria-hidden
                  className="absolute inset-x-0 -bottom-1 h-3 bg-[#a855f7]/20 blur-sm"
                />
              </span>
            </h3>
            <p className="font-bn mt-8 max-w-md text-[clamp(1rem,1.3vw,1.1rem)] leading-[1.8] text-black/65">
              যেখানে প্রতিটি শিক্ষার্থী তার নিজের পথ তৈরি করতে পারে — দক্ষতা, কৌতূহল এবং সাহস দিয়ে।
            </p>
            <ul className="mt-10 space-y-3 text-[13.5px] text-black/65">
              {[
                "নিজস্ব পথ",
                "প্রকৃত দক্ষতা",
                "উন্মুক্ত ভবিষ্যৎ",
              ].map((t) => (
                <li key={t} className="font-bn flex items-center gap-3">
                  <span className="inline-block size-1.5 rounded-full bg-[#a855f7] shadow-[0_0_10px_2px_rgba(168,85,247,0.55)]" />
                  {t}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
