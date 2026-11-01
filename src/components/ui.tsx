import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "secondary";

const base =
  "inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full text-sm font-medium transition-colors whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-paper hover:bg-accent hover:text-white",
  secondary: "border border-ink/80 text-ink hover:bg-ink hover:text-paper",
};

export function ButtonLink({
  href,
  variant = "secondary",
  external = false,
  children,
  className = "",
}: {
  href: string;
  variant?: Variant;
  external?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

// No project is deployed yet, so the demo button is shown but cannot be used.
export function LiveDemoButton() {
  return (
    <button
      type="button"
      disabled
      title="Not deployed yet"
      className={`${base} border border-dashed border-line-strong text-ink-3 cursor-not-allowed select-none`}
    >
      Live demo
      <span className="font-mono text-[11px]">not deployed yet</span>
    </button>
  );
}

export function TextLink({
  href,
  children,
  external = true,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-1 text-sm text-ink hover:text-accent-ink transition-colors ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="underline decoration-line-strong underline-offset-[3px] group-hover:decoration-accent">
        {children}
      </span>
      <ArrowUpRight className="size-3.5 text-ink-3 group-hover:text-accent-ink" aria-hidden />
    </a>
  );
}

export function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {items.map((item) => (
        <li
          key={item}
          className="font-mono text-[11.5px] text-ink-2 border border-line-strong rounded-full px-2.5 py-0.5"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 max-w-[62ch]">
      {items.map((item) => (
        <li key={item} className="relative pl-6 text-[15px] leading-relaxed text-ink-2">
          <span className="absolute left-0 top-[0.62em] h-[2px] w-3 bg-accent" aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function Section({
  id,
  index,
  title,
  meta,
  children,
}: {
  id: string;
  index: string;
  title: string;
  meta?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="border-t border-line"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-8 py-20 sm:py-28">
        <header data-reveal>
          <p className="font-mono text-xs text-accent-ink">§ {index}</p>
          <div className="mt-2 flex items-end gap-5">
            <h2
              id={`${id}-heading`}
              className="font-display font-bold text-[48px] sm:text-[72px] leading-[0.95] tracking-[-0.045em] text-ink"
            >
              {title}
            </h2>
            <span className="hidden sm:block flex-1 h-px bg-ink/80 mb-3" aria-hidden />
            {meta && (
              <span className="hidden sm:block font-mono text-xs text-ink-3 mb-1.5 whitespace-nowrap">{meta}</span>
            )}
          </div>
        </header>
        <div className="mt-12 sm:mt-16">{children}</div>
      </div>
    </section>
  );
}
