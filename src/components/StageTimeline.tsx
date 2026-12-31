import { STAGES } from "@/lib/types";

export function StageTimeline({ current }: { current: string }) {
  const idx = STAGES.indexOf(current as (typeof STAGES)[number]);
  return (
    <ol className="flex flex-col gap-0 sm:flex-row sm:gap-2" aria-label={`Status: ${current}`}>
      {STAGES.map((s, i) => {
        const state = i < idx ? "done" : i === idx ? "current" : "todo";
        return (
          <li key={s} className="flex flex-1 items-start gap-3 sm:flex-col sm:gap-1">
            <span
              aria-hidden="true"
              className={[
                "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-black sm:mt-0",
                state === "done" ? "bg-emerald-500 text-white" : "",
                state === "current" ? "bg-electric-600 text-white ring-4 ring-electric-100" : "",
                state === "todo" ? "border-2 border-line bg-white text-slate-400" : "",
              ].join(" ")}
            >
              {state === "done" ? "✓" : i + 1}
            </span>
            <span
              className={[
                "text-xs leading-tight sm:text-center",
                state === "current" ? "font-black text-ink" : "font-medium text-slate-500",
              ].join(" ")}
            >
              {s}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
