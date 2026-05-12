"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  FileText,
  Mic,
  Target,
  Sparkles,
  TrendingUp,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import { solutions, type Solution } from "@/lib/content";
import Modal from "./Modal";

const iconMap: Record<string, LucideIcon> = {
  FileText,
  Mic,
  Target,
  Sparkles,
  TrendingUp,
  Rocket,
};

const bentoClass = [
  "lg:col-span-2 lg:row-span-2", // 0 - large
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-1 lg:row-span-2", // 3 - tall
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-2 lg:row-span-1", // 5 - wide
];

export default function SolutionPreview() {
  const [active, setActive] = useState<Solution | null>(null);

  return (
    <section
      id="solutions"
      className="relative w-full overflow-hidden bg-white px-6 py-28 sm:px-10 sm:py-36"
    >
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col items-start gap-3 sm:mb-24">
          <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#a855f7]">
            / Solutions
          </span>
          <h2 className="font-bn max-w-3xl text-[clamp(2rem,4.2vw,3.4rem)] font-bold leading-[1.15] tracking-tight">
            ছয়টি টুল — <br className="hidden sm:block" />
            <span className="text-black/55">
              শেখা থেকে অর্জন পর্যন্ত।
            </span>
          </h2>
        </div>

        <div
          id="tools"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[210px] lg:grid-cols-4"
        >
          {solutions.map((s, i) => {
            const Icon = iconMap[s.icon] ?? Sparkles;
            return (
              <motion.button
                key={s.id}
                onClick={() => setActive(s)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{
                  duration: 0.9,
                  delay: i * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={[
                  "card-glow group relative flex flex-col justify-between overflow-hidden rounded-2xl",
                  "border border-black/[0.06] bg-white p-7 text-left",
                  "shadow-[0_2px_10px_-4px_rgba(0,0,0,0.04)]",
                  bentoClass[i] ?? "",
                  "min-h-[210px]",
                ].join(" ")}
              >
                {/* hover wash */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(120% 80% at 100% 0%, rgba(168,85,247,0.10) 0%, transparent 60%)",
                  }}
                />

                <div className="relative flex items-start justify-between">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl border border-black/[0.06] bg-white text-[#a855f7] transition-all duration-500 group-hover:border-[#a855f7]/30 group-hover:shadow-[0_0_24px_-6px_rgba(168,85,247,0.55)]">
                    <Icon size={18} strokeWidth={1.4} />
                  </span>
                  <span className="text-[10.5px] uppercase tracking-[0.32em] text-black/30 transition-colors duration-500 group-hover:text-[#a855f7]">
                    {s.english}
                  </span>
                </div>

                <div className="relative">
                  <h3 className="font-bn text-[clamp(1.25rem,1.8vw,1.65rem)] font-bold leading-[1.25] tracking-tight">
                    {s.title}
                  </h3>
                  <p className="font-bn mt-3 max-w-[28ch] text-[13.5px] leading-[1.65] text-black/55">
                    {s.description}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      <Modal
        open={!!active}
        onClose={() => setActive(null)}
        eyebrow="Tool"
        title={active?.title ?? ""}
        body={active?.description ?? ""}
      />
    </section>
  );
}
