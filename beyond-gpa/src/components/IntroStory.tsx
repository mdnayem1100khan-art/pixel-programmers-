"use client";

import { motion } from "framer-motion";

const lines = [
  "এটা কোনো বড় বিশ্লেষণ না।",
  "এটা শুধু একজন শিক্ষার্থীর চোখে দেখা বাস্তবতা।",
];

const subLines = [
  "আজ আমি ৫টি সমস্যা নিয়ে কথা বলব",
  "যেগুলো আমি নিজে অনুভব করেছি।",
];

export default function IntroStory() {
  return (
    <section className="relative w-full overflow-hidden bg-white px-6 py-32 sm:px-10 sm:py-40">
      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-12 md:gap-12">
        {/* Left abstract shape */}
        <div className="relative md:col-span-5 lg:col-span-5">
          <div className="sticky top-32 aspect-square w-full max-w-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-15%" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              {/* Soft layered abstract */}
              <div className="absolute inset-[10%] rounded-full bg-gradient-to-br from-[#f5f0ff] via-white to-[#f5f0ff] shadow-[inset_0_0_80px_rgba(168,85,247,0.08)]" />
              <div className="absolute inset-[22%] rounded-full border border-[#a855f7]/15" />
              <div className="absolute inset-[34%] rounded-full border border-[#a855f7]/10" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 60,
                  ease: "linear",
                  repeat: Infinity,
                }}
                className="absolute inset-[5%] rounded-full"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent, rgba(168,85,247,0.18), transparent 35%)",
                  mask: "radial-gradient(circle, transparent 60%, black 60.5%, black 62%, transparent 62.5%)",
                  WebkitMask:
                    "radial-gradient(circle, transparent 60%, black 60.5%, black 62%, transparent 62.5%)",
                }}
              />
              <div className="absolute left-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#a855f7] shadow-[0_0_30px_6px_rgba(168,85,247,0.55)]" />
            </motion.div>
          </div>
        </div>

        {/* Right text */}
        <div className="md:col-span-7 lg:col-span-7 md:pl-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-15%" }}
            variants={{
              visible: { transition: { staggerChildren: 0.18 } },
            }}
            className="font-bn text-[clamp(1.5rem,2.8vw,2.4rem)] font-semibold leading-[1.4] tracking-tight text-black"
          >
            {lines.map((l, i) => (
              <motion.p
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.9,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  },
                }}
                className="mb-2"
              >
                {l}
              </motion.p>
            ))}
          </motion.div>

          <div className="my-12 h-px w-24 bg-gradient-to-r from-[#a855f7]/40 to-transparent" />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-15%" }}
            variants={{
              visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
            }}
            className="font-bn max-w-xl text-[clamp(1.05rem,1.4vw,1.25rem)] leading-[1.8] text-black/60"
          >
            {subLines.map((l, i) => (
              <motion.p
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.9,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  },
                }}
              >
                {l}
              </motion.p>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
