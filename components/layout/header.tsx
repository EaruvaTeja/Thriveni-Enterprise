"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative w-full border-b border-[var(--line)] bg-[rgba(235,238,232,0.82)] z-30">
      <div className="max-w-[1360px] mx-auto px-4 md:px-10 h-[76px] grid grid-cols-2 md:grid-cols-[1fr_auto_1fr] items-center gap-4">
        {/* Brand */}
        <Link href="#home" className="font-bricolage text-2xl font-bold tracking-tight flex items-center gap-2.5 text-[var(--ink)]">
          <i className="w-0.5 h-6 bg-[repeating-linear-gradient(180deg,var(--green)_0_5px,transparent_5px_8px)] not-italic inline-block" />
          Thriveni
        </Link>

        {/* Center Pill Links (Desktop) */}
        <nav aria-label="Main" className="hidden md:flex items-center gap-1 p-1 border border-[var(--line)] rounded-full bg-[rgba(253,254,251,0.7)]">
          <Link href="#services" className="px-4 py-2 rounded-full font-instrument text-sm font-medium text-[var(--soft)] hover:text-[var(--ink)] hover:bg-[var(--white)] transition-colors">
            Services
          </Link>
          <Link href="#pricing" className="px-4 py-2 rounded-full font-instrument text-sm font-medium text-[var(--soft)] hover:text-[var(--ink)] hover:bg-[var(--white)] transition-colors">
            Pricing
          </Link>
          <Link href="#work" className="px-4 py-2 rounded-full font-instrument text-sm font-medium text-[var(--soft)] hover:text-[var(--ink)] hover:bg-[var(--white)] transition-colors">
            Work
          </Link>
          <Link href="#about" className="px-4 py-2 rounded-full font-instrument text-sm font-medium text-[var(--soft)] hover:text-[var(--ink)] hover:bg-[var(--white)] transition-colors">
            About
          </Link>
          <Link href="#contact" className="px-4 py-2 rounded-full font-instrument text-sm font-medium text-[var(--soft)] hover:text-[var(--ink)] hover:bg-[var(--white)] transition-colors">
            Contact
          </Link>
        </nav>

        {/* Right CTA / Burger */}
        <div className="justify-self-end flex items-center gap-2">
          <Link href="tel:+919704618853" className="hidden sm:inline-flex">
            <Button variant="secondary" size="header">
              Call us
            </Button>
          </Link>
          <Link href="#contact">
            <Button variant="primary" size="header">
              Get a quote
            </Button>
          </Link>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--white)] flex flex-col items-center justify-center gap-1 cursor-pointer"
          >
            <span className={`w-4 h-[1.5px] bg-[var(--ink)] transition-transform ${menuOpen ? "translate-y-[2.75px] rotate-45" : ""}`} />
            <span className={`w-4 h-[1.5px] bg-[var(--ink)] transition-transform ${menuOpen ? "-translate-y-[2.75px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="md:hidden absolute top-[84px] left-4 right-4 p-2 bg-[var(--white)] border border-[var(--line)] rounded-2xl shadow-xl z-40 flex flex-col gap-1">
          <Link href="#services" onClick={() => setMenuOpen(false)} className="px-4 py-3 rounded-lg font-instrument font-medium text-[var(--ink)] hover:bg-[var(--bg)]">
            Services
          </Link>
          <Link href="#pricing" onClick={() => setMenuOpen(false)} className="px-4 py-3 rounded-lg font-instrument font-medium text-[var(--ink)] hover:bg-[var(--bg)]">
            Pricing
          </Link>
          <Link href="#work" onClick={() => setMenuOpen(false)} className="px-4 py-3 rounded-lg font-instrument font-medium text-[var(--ink)] hover:bg-[var(--bg)]">
            Work
          </Link>
          <Link href="#about" onClick={() => setMenuOpen(false)} className="px-4 py-3 rounded-lg font-instrument font-medium text-[var(--ink)] hover:bg-[var(--bg)]">
            About
          </Link>
          <Link href="#contact" onClick={() => setMenuOpen(false)} className="px-4 py-3 rounded-lg font-instrument font-medium text-[var(--ink)] hover:bg-[var(--bg)]">
            Contact
          </Link>
        </div>
      )}
    </header>
  );
};
