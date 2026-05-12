export default function Footer() {
  return (
    <footer className="relative w-full bg-white px-6 pb-12 pt-20 sm:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-black/10 to-transparent" />

        <div className="mt-14 flex flex-col items-start justify-between gap-12 md:flex-row md:items-end">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="inline-block size-1.5 rounded-full bg-[#a855f7] shadow-[0_0_12px_2px_rgba(168,85,247,0.45)]" />
              <span className="text-[15px] font-semibold tracking-tight text-black">
                Beyond GPA
              </span>
            </div>
            <p className="mt-6 max-w-md text-[14px] leading-[1.7] text-black/55">
              Future of learning is not memorization.
              <br />
              It is understanding.
            </p>
          </div>

          <ul className="flex items-center gap-6 text-[12.5px] font-medium tracking-tight text-black/60">
            {[
              { label: "Twitter", href: "#" },
              { label: "Instagram", href: "#" },
              { label: "YouTube", href: "#" },
              { label: "Contact", href: "#" },
            ].map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="group relative inline-block py-1 transition-colors hover:text-black"
                >
                  {l.label}
                  <span className="pointer-events-none absolute -bottom-0.5 left-0 h-px w-0 bg-[#a855f7] transition-all duration-500 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-3 text-[11.5px] text-black/40 md:flex-row md:items-center">
          <span>© {new Date().getFullYear()} Beyond GPA. All rights reserved.</span>
          <span className="tracking-[0.3em] uppercase">
            Designed with care · Dhaka
          </span>
        </div>
      </div>
    </footer>
  );
}
