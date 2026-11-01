import { Award, GraduationCap } from "lucide-react";
import { CERTIFICATES, EDUCATION, LEADERSHIP } from "@/lib/content";
import { Section, TextLink } from "./ui";

export default function About() {
  return (
    <Section
      id="about"
      index="01"
      title="About"
      meta="Final year, B.E. AI & DS"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-12" data-reveal>
        <div className="lg:col-span-5">
          <p className="font-display font-medium text-[26px] sm:text-[32px] leading-[1.18] tracking-[-0.03em] text-ink text-pretty">
            I like the parts of AI work that happen <span className="marker">around the model</span>: getting
            clean data in, and getting something reliable out.
          </p>
        </div>

        <div className="lg:col-span-7 space-y-5 text-base sm:text-[17px] leading-relaxed text-ink-2 max-w-[62ch]">
          <p>
            I&apos;m in my final year of a B.E. in Artificial Intelligence and Data Science at Vasantdada
            Patil Pratishthan&apos;s College of Engineering, Mumbai. Most of what I know about building
            software came from projects that had to work end to end, not just in a notebook.
          </p>
          <p>
            My internship at Probox Infotech is a good example. The LLM call was a small part of the
            medical report summarizer. Most of the work was getting usable text out of scanned PDFs,
            deciding what to send to the model, and putting it all behind an API the frontend could
            depend on.
          </p>
          <p>
            That&apos;s the work I want to keep doing: AI features with a proper backend, a database and
            a deployment behind them. Right now I&apos;m getting comfortable with FastAPI, Docker and
            AWS, and working on getting my projects deployed.
          </p>
        </div>
      </div>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 border-t border-ink/80" data-reveal>
        <div className="py-8 md:pr-8 md:border-r border-b md:border-b-0 border-line">
          <p className="flex items-center gap-2 font-mono text-[11px] text-ink-3">
            <GraduationCap className="size-4 text-accent-ink" aria-hidden />
            Education
          </p>
          <p className="mt-4 font-display font-semibold text-[22px] leading-tight tracking-[-0.02em] text-ink">{EDUCATION.degree}</p>
          <p className="mt-2 text-sm text-ink-2">
            {EDUCATION.school}, {EDUCATION.university}
          </p>
          <p className="mt-3 font-mono text-xs text-ink-3">{EDUCATION.period}</p>
          <p className="mt-1 font-mono text-xs text-ink-3">{EDUCATION.grade}</p>
        </div>

        <div className="py-8 md:px-8 md:border-r border-b md:border-b-0 border-line">
          <p className="flex items-center gap-2 font-mono text-[11px] text-ink-3">
            <Award className="size-4 text-accent-ink" aria-hidden />
            Certifications
          </p>
          <ul className="mt-4 space-y-5">
            {CERTIFICATES.map((c) => (
              <li key={c.title}>
                <p className="text-[15px] font-medium text-ink">{c.title}</p>
                <p className="mt-1 font-mono text-xs text-ink-3">
                  {c.issuer} · {c.period}
                </p>
                {c.href ? (
                  <TextLink href={c.href} className="mt-2">
                    View certificate
                  </TextLink>
                ) : (
                  <p className="mt-2 text-xs text-ink-3">{c.status}</p>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="py-8 md:pl-8">
          <p className="font-mono text-[11px] text-ink-3">Outside of coursework</p>
          <ul className="mt-4 space-y-5">
            {LEADERSHIP.map((l) => (
              <li key={l.title}>
                <p className="text-[15px] font-medium text-ink">{l.title}</p>
                <p className="text-sm text-ink-3">{l.org}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{l.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
