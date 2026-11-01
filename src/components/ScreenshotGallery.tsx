"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface Shot {
  src: string;
  caption: string;
}

export default function ScreenshotGallery({ shots, label }: { shots: Shot[]; label: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };

  const step = useCallback(
    (delta: number) => setIndex((i) => (i === null ? i : (i + delta + shots.length) % shots.length)),
    [shots.length]
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  const current = index === null ? null : shots[index];

  return (
    <>
      <ul
        className="flex gap-5 sm:gap-7 overflow-x-auto snap-x snap-mandatory pb-6 [scrollbar-width:thin] [scrollbar-color:#1a1714_transparent]"
        aria-label={label}
      >
        {shots.map((shot, i) => (
          <li
            key={shot.src}
            className={`snap-start shrink-0 w-[150px] sm:w-[180px] ${i % 2 === 1 ? "sm:mt-10" : ""}`}
          >
            <button
              type="button"
              onClick={() => open(i)}
              className="block w-full overflow-hidden rounded-[24px] border-[6px] border-[#141414] bg-[#141414] cursor-zoom-in shadow-[0_16px_30px_-14px_rgb(0_0_0/0.55)] transition-transform hover:-translate-y-1"
              aria-label={`Enlarge screenshot: ${shot.caption}`}
            >
              <Image
                src={shot.src}
                alt={shot.caption}
                width={400}
                height={885}
                sizes="180px"
                className="w-full h-auto rounded-[18px]"
              />
            </button>
            <p className="mt-3 font-mono text-[11px] text-[#3d2c06]">{shot.caption}</p>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        className="m-auto bg-transparent p-0 max-w-none max-h-none outline-none"
        aria-label="Screenshot viewer"
      >
        {current && (
          <div className="flex flex-col items-center gap-3 p-4">
            <div className="flex items-center gap-2 sm:gap-4">
              <button
                type="button"
                onClick={() => step(-1)}
                className="size-10 inline-flex items-center justify-center rounded-full bg-[#fbf8f2] text-[#1a1714] hover:bg-white"
                aria-label="Previous screenshot"
              >
                <ChevronLeft className="size-5" />
              </button>
              <Image
                src={current.src}
                alt={current.caption}
                width={400}
                height={885}
                className="h-[78vh] w-auto rounded-lg"
              />
              <button
                type="button"
                onClick={() => step(1)}
                className="size-10 inline-flex items-center justify-center rounded-full bg-[#fbf8f2] text-[#1a1714] hover:bg-white"
                aria-label="Next screenshot"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
            <div className="flex items-center gap-4 text-[#fbf8f2]">
              <p className="font-mono text-xs">
                {current.caption} · {index! + 1}/{shots.length}
              </p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="inline-flex items-center gap-1 text-xs underline underline-offset-2"
              >
                <X className="size-3.5" aria-hidden />
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
