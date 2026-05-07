"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-premium-black pt-20">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold/10 via-transparent to-transparent opacity-50" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="mb-4 inline-block text-sm font-semibold tracking-widest text-gold uppercase">
            International Excellence in Learning
          </span>
          <h1 className="mb-6 text-5xl font-bold tracking-tight text-white sm:text-7xl">
            Master the Art of <br />
            <span className="text-gold italic font-serif">Exceptional</span> Growth.
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-zinc-400">
            Join an elite global community of learners. Access curated content from world-class experts,
            blending modern innovation with timeless principles.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button className="flex items-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-bold text-black transition-all hover:bg-gold hover:text-white">
              Explore Premium Courses
              <ArrowRight size={20} />
            </button>
            <button className="rounded-full border border-white/20 px-8 py-4 text-lg font-medium text-white transition-all hover:bg-white/5">
              View the Classics
            </button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-zinc-500">
        <div className="h-10 w-[1px] bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  );
};
