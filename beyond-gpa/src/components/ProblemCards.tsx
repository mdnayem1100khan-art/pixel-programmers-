"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { problems, type Problem } from "@/lib/content";
import Modal from "./Modal";

export default function ProblemCards() {
  const [active, setActive] = useState<Problem | null>(null);

  return (
    <section
      id="problems"
      className="relative w-full overflow-hidden bg-white px-6 py-28 sm:px-10 sm:py-36"
    >
      <div
        aria-hidden
        className="orb left-[-10%] top-[20%] h-[400px] w-[400px] bg-[#a855f7]/8"
      />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col items-start gap-3 sm:mb-24">
          <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#a855f7]">
            / Problems
          </span>
          <h2 className="font-bn max-w-3xl text-[clamp(2rem,4.2vw,3.4rem)] font-bold leading-[1.15] tracking-tight">
            পাঁচটি সমস্যা — <br className="hidden sm:block" />
            <span className="text-black/55">প্রতিদিন অনুভব করা।</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {problems.map((p, i) => (
            <motion.button
              key={p.id}
              onClick={() => setActive(p)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{
                duration: 0.9,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={[
                "card-glow group relative flex aspect-[5/6] flex-col justify-between overflow-hidden rounded-2xl",
                "border border-black/[0.06] bg-white/60 p-8 text-left backdrop-blur-md",
                "shadow-[0_2px_10px_-4px_rgba(0,0,0,0.04),inset_0_1px_0_rgba(255,255,255,0.7)]",
                i === 0 ? "lg:translate-y-3" : "",
                i === 2 ? "lg:-translate-y-4" : "",
                i === 4 ? "lg:translate-y-6" : "",
              ].join(" ")}
            >
              {/* radial inner light */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(80% 50% at 30% 0%, rgba(168,85,247,0.10) 0%, transparent 70%)",
                }}
              />
              <div className="relative flex items-start justify-between">
                <span className="text-xs font-medium tracking-[0.3em] text-black/35 group-hover:text-[#a855f7] transition-colors duration-500">
                  {p.number}
                </span>
                <span className="inline-flex size-8 items-center justify-center rounded-full border border-black/10 text-black/40 transition-all duration-500 group-hover:border-[#a855f7]/50 group-hover:text-[#a855f7] group-hover:rotate-12">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    <path
                      d="M2 10L10 2M10 2H4M10 2V8"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>

              <div className="relative">
                <h3 className="font-bn text-[clamp(1.4rem,2vw,1.75rem)] font-bold leading-[1.25] tracking-tight">
                  {p.title}
                </h3>
                <p className="font-bn mt-3 max-w-[18ch] text-[14.5px] leading-[1.65] text-black/55">
                  {p.description}
                </p>
              </div>
            </motion.button>
          ))}

          {/* End card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{
              duration: 0.9,
              delay: problems.length * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative flex aspect-[5/6] flex-col items-start justify-end overflow-hidden rounded-2xl border border-dashed border-black/10 p-8 lg:translate-y-2"
          >
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-br from-[#f5f0ff]/70 via-white to-white"
            />
            <div className="relative">
              <span className="text-xs font-medium uppercase tracking-[0.3em] text-[#a855f7]">
                + আরও
              </span>
              <p className="font-bn mt-4 text-[clamp(1.1rem,1.6vw,1.4rem)] font-medium leading-[1.5] tracking-tight text-black/70">
                সমস্যা একটাই না।
                <br />
                কিন্তু আজ শুধু পাঁচটি।
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <Modal
        open={!!active}
        onClose={() => setActive(null)}
        number={active?.number}
        eyebrow="সমস্যা"
        title={active?.title ?? ""}
        body={active?.body ?? ""}
      />
    </section>
  );
}
