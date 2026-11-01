import Image from "next/image";
import { ArrowDownRight, Github, Linkedin } from "lucide-react";
import { LINKS, LOCATION } from "@/lib/content";
import { ButtonLink } from "./ui";

// Real figures from my résumé; the suffix is drawn in the accent colour.
const STATS = [
  { value: "500", suffix: "+", label: "documents run through my internship pipeline at Probox" },
  { value: "15", suffix: "+", label: "résumé fields parsed per upload in InternshipOS" },
  { value: "3", suffix: "", label: "platforms the sports app runs on: iOS, Android and web" },
  { value: "8.0", suffix: "", label: "CGPA in B.E. AI & Data Science, up to Semester VI" },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="graph-paper graph-fade absolute inset-0 -z-10" aria-hidden />

      <div className="mx-auto max-w-[1160px] px-4 sm:px-8 pt-24 sm:pt-32 pb-16 sm:pb-24">
        <div className="flex items-center justify-between font-mono text-xs text-ink-3">
          <span>AI Engineer · LLM & AI Integration</span>
          <span className="inline-flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inset-0 rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
              <span className="relative size-2 rounded-full bg-accent" />
            </span>
            Open to 2027 roles
          </span>
        </div>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-14 items-center">
          <div className="lg:col-span-7">
            <h1 className="font-display text-[60px] sm:text-[100px] lg:text-[112px] leading-[0.86] font-bold tracking-[-0.06em] text-ink">
              Vedant
              <br />
              Dhoke<span className="text-accent">.</span>
            </h1>

            <p className="mt-8 font-display font-medium text-[26px] sm:text-[34px] leading-[1.15] tracking-[-0.03em] text-ink max-w-[24ch] text-pretty">
              I build <span className="marker">applied AI systems</span> and the backend and app
              code that make them usable.
            </p>

            <p className="mt-6 text-base sm:text-[17px] leading-relaxed text-ink-2 max-w-[54ch] text-pretty">
              Final-year AI & Data Science student at VPPCOE, Mumbai. I recently finished an internship
              at Probox Infotech, working on a pipeline that reads medical reports and summarizes them.
              I&apos;m most interested in retrieval, document processing and backend work.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href="#projects" variant="primary">
                View projects
                <ArrowDownRight className="size-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href={LINKS.resume} external>
                Download résumé
              </ButtonLink>
              <div className="flex items-center">
                <a
                  href={LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center justify-center size-11 rounded-full text-ink-2 hover:text-ink hover:bg-paper-2"
                >
                  <Github className="size-5" aria-hidden />
                </a>
                <a
                  href={LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center justify-center size-11 rounded-full text-ink-2 hover:text-ink hover:bg-paper-2"
                >
                  <Linkedin className="size-5" aria-hidden />
                </a>
              </div>
            </div>
          </div>

          {/* Photo as a taped-in print, with a note stuck beside it */}
          <div className="lg:col-span-5 relative mx-auto w-full max-w-[340px] sm:max-w-[380px] pb-10">
            <figure className="relative rotate-[2.5deg] bg-surface p-3 pb-12 shadow-[0_18px_40px_-18px_rgb(26_23_20/0.45),0_2px_6px_rgb(26_23_20/0.08)]">
              <span className="tape -top-3 left-6 -rotate-[8deg]" aria-hidden />
              <span className="tape -top-3 right-6 rotate-[7deg]" aria-hidden />
              <div className="aspect-[4/5] overflow-hidden bg-paper-2">
                <Image
                  src="/Profile_Pic_Small.jpg"
                  alt="Portrait of Vedant Dhoke"
                  width={607}
                  height={809}
                  priority
                  sizes="(min-width: 1024px) 380px, 340px"
                  className="size-full object-cover object-[50%_25%] saturate-[0.9] contrast-[1.03]"
                />
              </div>
              <figcaption className="absolute bottom-3.5 right-4 font-mono text-[12px] text-ink-3">
                Me, January 2026
              </figcaption>
            </figure>

            <div className="absolute -left-3 sm:-left-14 bottom-0 w-[190px] -rotate-[4deg] bg-marker p-4 shadow-[0_10px_24px_-12px_rgb(26_23_20/0.45)]">
              <p className="font-mono text-[10.5px] uppercase tracking-wider text-[#5c4a0e]">Right now</p>
              <p className="mt-1.5 text-[13.5px] leading-snug text-[#2b2410]">
                Final year of my B.E. Learning FastAPI, Docker and AWS, and getting my projects deployed.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 sm:mt-24" data-reveal>
          <div className="flex items-center justify-between font-mono text-[11px] text-ink-3 pb-3 border-b border-ink/80">
            <span>In numbers</span>
            <span>Graduating 2027 · {LOCATION}</span>
          </div>
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={`py-6 sm:py-8 pr-4 sm:pr-6 ${i % 2 === 1 ? "pl-4 sm:pl-6 border-l border-line" : ""} ${
                  i === 2 ? "lg:pl-6 lg:border-l border-line" : ""
                } ${i < 2 ? "border-b border-line lg:border-b-0" : ""}`}
              >
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-display font-bold text-[52px] sm:text-[72px] leading-none tracking-[-0.05em] text-ink">
                    {s.value}
                    <span className="text-accent">{s.suffix}</span>
                  </span>
                  <span className="mt-3 block text-[13.5px] leading-snug text-ink-2 max-w-[24ch]" aria-hidden>
                    {s.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
