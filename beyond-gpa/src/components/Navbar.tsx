"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "Problems", href: "#problems" },
  { label: "Solutions", href: "#solutions" },
  { label: "Vision", href: "#vision" },
  { label: "Tools", href: "#tools" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        setHidden(y > last && y > 200);
        last = y;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <nav
      aria-label="Primary"
      className={[
        "fixed inset-x-0 top-0 z-50",
        "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        hidden ? "-translate-y-full" : "translate-y-0",
      ].join(" ")}
    >
      <div
        className={[
          "mx-auto flex max-w-7xl items-center justify-between",
          "px-6 sm:px-10 lg:px-14",
          "h-16 sm:h-20",
          "transition-all duration-500",
          scrolled
            ? "backdrop-blur-xl bg-white/60 border-b border-black/[0.04]"
            : "bg-transparent",
        ].join(" ")}
      >
        <a
          href="#top"
          className="group inline-flex items-baseline gap-2 text-[15px] sm:text-base font-semibold tracking-tight"
        >
          <span className="inline-block size-1.5 rounded-full bg-[#a855f7] shadow-[0_0_12px_2px_rgba(168,85,247,0.45)]" />
          <span>Beyond GPA</span>
        </a>

        <ul className="hidden sm:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative inline-block py-1 text-[13px] font-medium text-black/70 hover:text-black transition-colors"
              >
                {l.label}
                <span className="pointer-events-none absolute -bottom-0.5 left-0 h-px w-0 bg-[#a855f7] transition-all duration-500 ease-out group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#solutions"
          className="hidden sm:inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-[12.5px] font-medium tracking-tight backdrop-blur-md transition-all duration-300 hover:border-[#a855f7]/40 hover:shadow-[0_0_24px_-4px_rgba(168,85,247,0.45)]"
        >
          Get Started
          <span className="text-[#a855f7]">→</span>
        </a>
      </div>
    </nav>
  );
}
