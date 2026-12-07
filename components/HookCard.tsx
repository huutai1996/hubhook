import type { Category, Hook } from "@/lib/types";

// One badge color per category; 800/200 text on 100/950 backgrounds keeps
// contrast above WCAG AA in both color schemes.
const categoryStyles: Record<Category, string> = {
  Security: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-200",
  "Formatting & Linting":
    "bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200",
  Testing: "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-200",
  "Git & Workflow":
    "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-200",
  Notifications:
    "bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-200",
  "Logging & Observability":
    "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200",
  "Context & Session":
    "bg-pink-100 text-pink-800 dark:bg-pink-950 dark:text-pink-200",
};

export function HookCard({ hook }: { hook: Hook }) {
  return (
    <article className="flex h-full flex-col gap-3 rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2 className="text-lg font-semibold leading-snug">{hook.name}</h2>

      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${categoryStyles[hook.category]}`}
        >
          {hook.category}
        </span>
        {hook.event && (
          <code className="rounded-md border border-border px-1.5 py-0.5 font-mono text-xs text-muted">
            {hook.event}
          </code>
        )}
      </div>

      <p className="line-clamp-3 text-sm leading-6 text-muted">
        {hook.description}
      </p>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2 text-sm">
        {hook.author ? (
          <span className="text-muted">
            by <span className="font-medium text-foreground">{hook.author}</span>
          </span>
        ) : (
          <span />
        )}
        <a
          href={hook.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${hook.name} on GitHub (opens in a new tab)`}
          className="rounded font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          View on GitHub ↗
        </a>
      </div>
    </article>
  );
}
