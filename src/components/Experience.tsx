import { ROLES } from "@/lib/content";
import { Bullets, Section, Stack, TextLink } from "./ui";

export default function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      title="Experience"
      meta="2026 – present"
    >
      <ol className="relative">
        {/* Timeline rail */}
        <span
          className="absolute left-[7px] sm:left-[223px] top-2 bottom-2 w-px bg-line-strong"
          aria-hidden
        />
        {ROLES.map((role) => (
          <li
            key={role.org}
            data-reveal
            className="relative grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-x-12 gap-y-3 pl-9 sm:pl-0 pb-14 last:pb-0"
          >
            <span
              className={`absolute left-0 sm:left-[216px] top-1.5 size-[15px] rounded-full border-2 ${
                role.current ? "bg-accent border-accent" : "bg-paper border-ink"
              }`}
              aria-hidden
            />
            <div className="sm:text-right">
              <p className="font-mono text-xs text-ink">{role.period}</p>
              <p className="mt-2 inline-block font-mono text-[11px] text-ink-2 bg-paper-2 rounded-full px-2.5 py-0.5">
                {role.kind}
              </p>
            </div>

            <div className="sm:pl-2">
              <h3 className="font-display font-semibold text-[26px] sm:text-[30px] leading-[1.1] tracking-[-0.03em] text-ink">{role.title}</h3>
              <p className="mt-1 text-[15px] font-medium text-accent-ink">{role.org}</p>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-ink-2 max-w-[62ch]">
                {role.summary}
              </p>

              {role.points.length > 0 && (
                <div className="mt-5">
                  <Bullets items={role.points} />
                </div>
              )}

              {(role.stack || role.link) && (
                <div className="mt-6 flex flex-col gap-4">
                  {role.stack && <Stack items={role.stack} />}
                  {role.link && <TextLink href={role.link.href}>{role.link.label}</TextLink>}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
