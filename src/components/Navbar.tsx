"use client";

import React from "react";
import Link from "next/link";
import { Globe, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/50 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-bold tracking-tighter text-white">
                ELARA<span className="text-gold">.</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link href="/courses" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">Courses</Link>
              <Link href="/classics" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">Classics</Link>
              <Link href="/about" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">About</Link>
              <button className="flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors">
                <Globe size={16} />
                <span>EN</span>
              </button>
              <Link
                href="/login"
                className="rounded-full bg-white px-6 py-2 text-sm font-semibold text-black transition-all hover:bg-gold hover:text-white"
              >
                Sign In
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-black border-b border-white/10">
          <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
            <Link href="/courses" className="block rounded-md px-3 py-2 text-base font-medium text-white">Courses</Link>
            <Link href="/classics" className="block rounded-md px-3 py-2 text-base font-medium text-zinc-300">Classics</Link>
            <Link href="/about" className="block rounded-md px-3 py-2 text-base font-medium text-zinc-300">About</Link>
            <Link href="/login" className="block rounded-md px-3 py-2 text-base font-medium text-gold">Sign In</Link>
          </div>
        </div>
      )}
    </nav>
  );
};
