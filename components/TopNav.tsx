"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, profile } from "@/data/portfolio";
import { TermButton } from "./ui";

export default function TopNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="sticky top-0 z-30 -mx-4 mb-6 border-b border-term-border bg-term-bg/90 px-4 backdrop-blur sm:-mx-6 sm:px-6 lg:mx-0 lg:rounded-lg lg:border lg:bg-term-panel/80 lg:px-5">
      <div className="flex h-14 items-center justify-between">
        <span className="text-term-green">&gt;_</span>

        <nav className="hidden lg:flex items-center gap-6 text-xs xl:text-sm">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="tracking-wide text-term-muted transition-colors hover:text-term-green"
            >
              {l.label.toUpperCase()}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <TermButton href={profile.resumeUrl} variant="outline">
            resume.pdf
          </TermButton>
        </div>

        <button
          className="lg:hidden text-term-text"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-term-border py-3 flex flex-col gap-1">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-2 text-sm text-term-muted hover:bg-term-panel2 hover:text-term-green"
            >
              &gt;_ {l.label}
            </a>
          ))}
          <a
            href={profile.resumeUrl}
            className="mt-2 rounded-md border border-term-border2 px-3 py-2 text-center text-sm text-term-text hover:border-term-green hover:text-term-green"
          >
            &gt;_ resume.pdf
          </a>
        </div>
      )}
    </div>
  );
}
