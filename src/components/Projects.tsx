import { ArrowDownRight, Building2, Github, Plus } from "lucide-react";
import { PROJECTS, SPORTS_SCREENSHOTS, type Project } from "@/lib/content";
import { Bullets, ButtonLink, LiveDemoButton, Section, Stack } from "./ui";
import ScreenshotGallery from "./ScreenshotGallery";

// Quick-scan list of every project, linking down to its case study.
function ProjectIndex() {
  return (
    <ol className="border-t border-ink/80" data-reveal>
      {PROJECTS.map((p) => (
        <li key={p.id} className="border-b border-line">
          <a
            href={`#${p.id}`}
            className="group grid grid-cols-[44px_1fr_auto] sm:grid-cols-[64px_1fr_200px_90px_24px] items-center gap-x-4 py-5 sm:py-6 transition-colors hover:bg-paper-2/70 -mx-3 px-3 rounded-md"
          >
            <span className="font-mono text-xs text-accent-ink">{p.index}</span>
            <span>
              <span className="block font-display font-semibold text-[22px] sm:text-[28px] leading-tight tracking-[-0.03em] text-ink transition-transform group-hover:translate-x-1">
                {p.name}
              </span>
              <span className="block sm:hidden mt-1 font-mono text-[11px] text-ink-3">
                {p.context.split(",")[0]} · {p.period}
              </span>
            </span>
            <span className="hidden sm:block text-sm text-ink-2">{p.context.split(",")[0]}</span>
            <span className="hidden sm:block font-mono text-xs text-ink-3">{p.period.match(/\d{4}/)?.[0]}</span>
            <ArrowDownRight
              className="size-5 text-ink-3 transition-colors group-hover:text-accent justify-self-end"
              aria-hidden
            />
          </a>
        </li>
      ))}
    </ol>
  );
}

// System diagram as numbered steps on a rail.
function Flow({ steps, title }: { steps: NonNullable<Project["pipeline"]>; title: string }) {
  return (
    <figure className="rounded-xl border border-line bg-surface p-5 sm:p-7">
      <figcaption className="flex items-center justify-between font-mono text-[11px] text-ink-3">
        <span>{title}</span>
        <span>{steps.length} steps</span>
      </figcaption>
      <ol className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-6">
        {steps.map((s, i) => (
          <li key={s.step} className="relative flex gap-3.5">
            <span className="shrink-0 inline-flex size-8 items-center justify-center rounded-full bg-ink text-paper font-mono text-[11px]">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="pt-1">
              <p className="text-[15px] font-semibold text-ink">{s.step}</p>
              <p className="mt-0.5 text-[13.5px] leading-snug text-ink-3">{s.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}

function EngineeringNotes({ notes }: { notes: NonNullable<Project["notes"]> }) {
  return (
    <details className="group border-y border-line">
      <summary className="flex items-center justify-between py-5 cursor-pointer text-[15px] font-medium text-ink hover:text-accent-ink">
        <span>
          Engineering notes
          <span className="font-mono text-xs text-ink-3 ml-3">
            {notes.length} decision{notes.length > 1 ? "s" : ""}
          </span>
        </span>
        <span className="inline-flex size-8 items-center justify-center rounded-full border border-line-strong group-open:bg-ink group-open:text-paper group-open:border-ink transition-colors">
          <Plus className="size-4 transition-transform group-open:rotate-45" aria-hidden />
        </span>
      </summary>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 pb-7">
        {notes.map((n) => (
          <div key={n.heading} className="border-l-2 border-accent pl-4">
            <p className="text-[15px] font-semibold text-ink">{n.heading}</p>
            <p className="mt-1.5 text-[15px] leading-relaxed text-ink-2">{n.body}</p>
          </div>
        ))}
      </div>
    </details>
  );
}

// Sticky column with the facts: what it is, when, the stack and the links.
function ProjectAside({ project }: { project: Project }) {
  return (
    <aside className="lg:sticky lg:top-24 self-start">
      <p className="font-display font-bold text-[72px] sm:text-[96px] leading-[0.8] tracking-[-0.05em] text-accent" aria-hidden>
        {project.index}
      </p>
      <h3 className="mt-5 font-display font-bold text-[32px] sm:text-[40px] leading-[1.02] tracking-[-0.035em] text-ink">
        {project.name}
      </h3>
      {project.tagline && <p className="mt-2 text-[15px] text-ink-2">{project.tagline}</p>}

      <dl className="mt-8 space-y-5 text-sm">
        <div>
          <dt className="font-mono text-[11px] text-ink-3">Context</dt>
          <dd className="mt-1 text-ink">{project.context}</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] text-ink-3">When</dt>
          <dd className="mt-1 text-ink">{project.period}</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] text-ink-3">Stack</dt>
          <dd className="mt-2">
            <Stack items={project.stack} />
          </dd>
        </div>
      </dl>

      <div className="mt-8">
        {project.internship ? (
          <p className="flex items-start gap-3 rounded-lg border border-line-strong bg-paper-2/60 px-4 py-3 text-[13.5px] leading-relaxed text-ink-2">
            <Building2 className="size-4 mt-0.5 shrink-0 text-accent-ink" aria-hidden />
            Built during my internship at Probox Infotech for internal use, so there is no public demo and the
            code is private.
          </p>
        ) : (
          <div className="flex flex-wrap gap-3">
            {project.githubUrl && (
              <ButtonLink href={project.githubUrl} external variant="primary">
                <Github className="size-4" aria-hidden />
                Source on GitHub
              </ButtonLink>
            )}
            <LiveDemoButton />
          </div>
        )}
      </div>
    </aside>
  );
}

function CaseStudy({ project, visual }: { project: Project; visual?: React.ReactNode }) {
  return (
    <article id={project.id} className="scroll-mt-20 border-t-2 border-ink pt-10 sm:pt-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-14 gap-y-10">
        <div className="lg:col-span-4">
          <ProjectAside project={project} />
        </div>

        <div className="lg:col-span-8 min-w-0 space-y-10" data-reveal>
          <div>
            <p className="font-mono text-[11px] text-accent-ink">The problem</p>
            <p className="mt-3 font-display font-semibold text-[24px] sm:text-[30px] leading-[1.18] tracking-[-0.025em] text-ink text-pretty">
              {project.problem}
            </p>
            <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-ink-2 max-w-[62ch]">
              {project.description}
            </p>
          </div>

          {visual}

          <div>
            <p className="font-mono text-[11px] text-accent-ink">What I did</p>
            <div className="mt-4">
              <Bullets items={project.contribution} />
            </div>
          </div>

          {project.notes && <EngineeringNotes notes={project.notes} />}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [medical, internship, sports, sentinel] = PROJECTS;

  return (
    <Section id="projects" index="03" title="Projects" meta="04 case studies">
      <ProjectIndex />

      <div className="mt-20 sm:mt-28 space-y-24 sm:space-y-32">
        <CaseStudy
          project={medical}
          visual={<Flow steps={medical.pipeline!} title="How a report moves through the system" />}
        />
        <CaseStudy
          project={internship}
          visual={<Flow steps={internship.pipeline!} title="How a résumé is analysed" />}
        />
        <CaseStudy
          project={sports}
          visual={
            <div className="rounded-xl bg-sun pt-8 pb-5 px-5 sm:pt-10 sm:px-8">
              <ScreenshotGallery shots={SPORTS_SCREENSHOTS} label="Screenshots of the sports academy app" />
            </div>
          }
        />
        <CaseStudy
          project={sentinel}
          visual={<Flow steps={sentinel.pipeline!} title="Detection pipeline" />}
        />
      </div>
    </Section>
  );
}
