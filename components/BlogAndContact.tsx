"use client";

import { useState } from "react";
import { Mail, Send } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Panel, PanelHeader, TermButton } from "./ui";

export function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? "sent" : "error");
      if (res.ok) setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const inputClass = "w-full rounded-md border border-term-border2 bg-term-bg px-3 py-2 text-sm text-term-text placeholder:text-term-faint focus:border-term-green focus:outline-none";

  return (
    <section id="contact" className="scroll-mt-24 mt-6">
      <Panel>
        <PanelHeader>contact --new</PanelHeader>
        <div className="grid grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-2">
          <div>
            <p className="text-sm text-term-muted leading-relaxed">
              Open to software engineering roles in backend and applied AI.
              Reach out and I&apos;ll get back to you.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <TermButton href={profile.socials.email} variant="solid">
                <Mail size={14} /> say_hello
              </TermButton>
            </div>
          </div>

          <form className="space-y-3" onSubmit={handleSubmit} aria-label="Contact form">
            <div>
              <label htmlFor="name" className="mb-1 block text-[11px] text-term-muted">name</label>
              <input
                id="name" type="text" placeholder="jane_doe" required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1 block text-[11px] text-term-muted">email</label>
              <input
                id="email" type="email" placeholder="jane@example.com" required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-1 block text-[11px] text-term-muted">message</label>
              <textarea
                id="message" rows={3} placeholder="Let's build something..." required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${inputClass} resize-none`}
              />
            </div>
            <div className="flex items-center gap-4">
              <button
                type="submit"
                disabled={status === "sending"}
                className="flex items-center gap-2 rounded-md bg-term-green px-4 py-2.5 text-xs font-medium text-term-bg transition-colors hover:bg-term-greenBright disabled:opacity-50"
              >
                <Send size={13} />
                {status === "sending" ? "sending..." : "send_message"}
              </button>
              {status === "sent" && <span className="text-xs text-term-green">// message sent ✓</span>}
              {status === "error" && <span className="text-xs text-red-400">// failed. try again.</span>}
            </div>
          </form>
        </div>
      </Panel>
    </section>
  );
}
