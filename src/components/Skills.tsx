import { SKILLS, SKILLS_BASIC } from "@/lib/content";
import { Section } from "./ui";

export default function Skills() {
  return (
    <Section id="skills" index="04" title="Skills" meta="From my projects and coursework">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] text-ink-3">
        <span className="inline-flex items-center gap-2">
          <span className="inline-block w-5 h-3 rounded-full border border-ink/70 bg-surface" aria-hidden />
          Used in projects
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="inline-block w-5 h-3 rounded-full border border-dashed border-ink-3" aria-hidden />
          Currently learning
        </span>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-ink/80" data-reveal>
        {SKILLS.map((group, i) => (
          <div key={group.group} className="relative border-r border-b border-ink/80 bg-surface/50 p-6 sm:p-7">
            <span className="absolute inset-x-0 top-0 h-1" style={{ background: group.tone }} aria-hidden />
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display font-bold text-[22px] tracking-[-0.03em] text-ink">{group.group}</h3>
              <span className="font-mono text-[11px] text-ink-3">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-ink/70 bg-surface px-3 py-1 text-[13.5px] text-ink"
                >
                  {item}
                </li>
              ))}
              {group.learning?.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-dashed border-ink-3 px-3 py-1 text-[13.5px] text-ink-2"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="lg:col-span-2 border-r border-b border-ink/80 p-6 sm:p-7 flex flex-col justify-between gap-6 bg-marker text-ink">
          <p className="font-display font-bold text-[22px] tracking-[-0.03em]">Also</p>
          <p className="text-[15px] leading-relaxed text-ink-2">
            Basic working knowledge of {SKILLS_BASIC.join(" and ")}.
          </p>
        </div>
      </div>
    </Section>
  );
}
