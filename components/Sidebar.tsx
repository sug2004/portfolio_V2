"use client";

import { useState } from "react";
import { Github, Linkedin, Twitter, Mail, MapPin, Code2 } from "lucide-react";
import { profile, sidebarNav, terminalHelp } from "@/data/portfolio";

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  email: Mail,
};

export default function Sidebar({ activeHref }: { activeHref: string }) {
  const [history, setHistory] = useState<string[]>([
    "sugrish@dev:~$ help",
    "Available commands:",
  ]);

  return (
    <aside className="w-full lg:w-[280px] shrink-0 lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)] lg:overflow-y-auto space-y-5 pr-0 lg:pr-1">
      {/* prompt line */}
      <p className="text-xs text-term-muted hidden lg:block">
        sugrish@dev:~$ <span className="cursor-caret h-3 align-middle" />
      </p>

      {/* Profile card */}
      <div className="rounded-lg border border-term-border bg-term-panel2 p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-term-border2 bg-term-bg text-term-green">
            <Code2 size={26} strokeWidth={1.5} />
          </div>
          <div>
            <h1 className="text-base font-semibold text-term-green leading-tight">
              {profile.name}
              <span className="cursor-caret h-4 ml-0.5 align-middle" />
            </h1>
            <p className="text-sm text-term-text mt-1">{profile.role}</p>
            <p className="text-xs text-term-muted mt-0.5">{profile.tags}</p>
            <p className="flex items-center gap-1 text-xs text-term-muted mt-1.5">
              <MapPin size={12} /> {profile.location}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div>
        <p className="mb-2 px-1 text-[11px] tracking-widest text-term-muted">
          NAVIGATION
        </p>
        <nav className="flex flex-col gap-1">
          {sidebarNav.map((item) => {
            const active = item.href === activeHref;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between rounded-md px-3 py-2 text-sm transition-colors ${
                  active
                    ? "bg-term-panel border border-term-border2 text-term-green"
                    : "text-term-muted hover:text-term-text hover:bg-term-panel/60"
                }`}
              >
                <span className="flex items-center gap-2">
                  <span className="text-term-faint">&gt;_</span>
                  {item.label}
                </span>
                {active && (
                  <span className="h-1.5 w-1.5 rounded-full bg-term-green" />
                )}
              </a>
            );
          })}
        </nav>
      </div>

      {/* Terminal help widget */}
      <div>
        <p className="mb-2 px-1 text-[11px] tracking-widest text-term-muted">
          TERMINAL
        </p>
        <div className="rounded-lg border border-term-border bg-term-panel2 p-4 text-xs">
          <p className="text-term-text">sugrish@dev:~$ help</p>
          <p className="text-term-muted mt-1">Available commands:</p>
          <ul className="mt-2 space-y-1">
            {terminalHelp.map((c) => (
              <li key={c.cmd} className="flex gap-2">
                <span className="w-20 shrink-0 text-term-green">
                  {c.cmd}
                </span>
                <span className="text-term-muted">- {c.desc}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-term-text">
            sugrish@dev:~$ <span className="cursor-caret h-3 align-middle" />
          </p>
        </div>
      </div>

      {/* Connect */}
      <div>
        <p className="mb-2 px-1 text-[11px] tracking-widest text-term-muted">
          CONNECT
        </p>
        <div className="flex gap-2">
          {(Object.keys(profile.socials) as Array<keyof typeof iconMap>).map(
            (key) => {
              const Icon = iconMap[key];
              return (
                <a
                  key={key}
                  href={profile.socials[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={key}
                  className="flex h-9 w-9 items-center justify-center rounded-md border border-term-border2 text-term-muted transition-colors hover:border-term-green hover:text-term-green"
                >
                  <Icon size={16} />
                </a>
              );
            }
          )}
        </div>
      </div>

      <div className="pt-2 pb-4 text-[11px] text-term-faint">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p className="mt-1">Built with Next.js &amp; Tailwind</p>
      </div>
    </aside>
  );
}
