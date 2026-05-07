import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="bg-premium-black border-t border-white/5 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="col-span-1 md:col-span-2">
            <span className="text-2xl font-bold tracking-tighter text-white">
              ELARA<span className="text-gold">.</span>
            </span>
            <p className="mt-6 max-w-sm text-zinc-400">
              The world's most exclusive learning platform for leaders, visionaries, and lifelong scholars.
              Redefining education through elegance and excellence.
            </p>
          </div>
          <div>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">Platform</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li><Link href="/courses" className="hover:text-gold transition-colors">Premium Courses</Link></li>
              <li><Link href="/classics" className="hover:text-gold transition-colors">The Classics</Link></li>
              <li><Link href="/instructors" className="hover:text-gold transition-colors">Our Faculty</Link></li>
              <li><Link href="/membership" className="hover:text-gold transition-colors">Membership</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">Connect</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li><Link href="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
              <li><Link href="/careers" className="hover:text-gold transition-colors">Careers</Link></li>
              <li><Link href="/press" className="hover:text-gold transition-colors">Press</Link></li>
              <li><Link href="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-20 border-t border-white/5 pt-8 text-center text-xs text-zinc-500 uppercase tracking-widest">
          © {new Date().getFullYear()} Elara International Learning. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};
