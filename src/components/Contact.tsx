"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { LINKS } from "@/lib/content";

const OTHER_LINKS = [
  { label: "GitHub", value: "github.com/VedantDhoke11", href: LINKS.github },
  { label: "LinkedIn", value: "linkedin.com/in/vedant-dhoke", href: LINKS.linkedin },
  { label: "Résumé", value: "PDF on Google Drive", href: LINKS.resume },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked (insecure context, permissions). The mailto link still works.
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-t border-line relative overflow-hidden">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8 pt-20 sm:pt-28 pb-16">
        <p className="font-mono text-xs text-accent-ink">§ 05 · Contact</p>
        <h2
          id="contact-heading"
          className="mt-3 font-display font-bold text-[52px] sm:text-[104px] lg:text-[128px] leading-[0.9] tracking-[-0.06em] text-ink"
        >
          Hiring for <span className="text-accent">2027?</span>
        </h2>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-12">
          <div className="lg:col-span-7">
            <p className="text-[17px] sm:text-lg leading-relaxed text-ink-2 max-w-[50ch]">
              I&apos;m looking for AI engineering, backend and software roles from 2027, and internships
              before then. Email is the quickest way to reach me.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
              <a
                href={`mailto:${LINKS.email}`}
                className="text-[22px] sm:text-[34px] font-medium tracking-[-0.02em] text-ink underline decoration-accent decoration-2 underline-offset-[8px] hover:text-accent transition-colors break-all"
              >
                {LINKS.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border border-line-strong text-xs text-ink-2 hover:text-ink hover:border-ink transition-colors"
              >
                {copied ? <Check className="size-3.5" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
                <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>

          <ul className="lg:col-span-5 border-t border-line">
            {OTHER_LINKS.map((l) => (
              <li key={l.label} className="border-b border-line">
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[96px_1fr_auto] items-center gap-4 py-5"
                >
                  <span className="font-mono text-xs text-ink-3">{l.label}</span>
                  <span className="text-[15px] text-ink group-hover:text-accent transition-colors truncate">
                    {l.value}
                  </span>
                  <ArrowUpRight
                    className="size-4 text-ink-3 group-hover:text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
