export type Category =
  | "Security"
  | "Formatting & Linting"
  | "Testing"
  | "Git & Workflow"
  | "Notifications"
  | "Logging & Observability"
  | "Context & Session";

export type HookEvent =
  | "PreToolUse"
  | "PostToolUse"
  | "UserPromptSubmit"
  | "Notification"
  | "Stop"
  | "SubagentStop"
  | "SessionStart"
  | "SessionEnd"
  | "PreCompact";

export interface Hook {
  /** kebab-case slug, unique */
  id: string;
  /** display name */
  name: string;
  /** exactly one category */
  category: Category;
  /** 1–2 sentences, plain text, ≤ 200 chars */
  description: string;
  /** https://github.com/<owner>/<repo>[/...] */
  repoUrl: string;
  /** optional: primary lifecycle event */
  event?: HookEvent;
  /** optional: GitHub owner, shown as "by <author>" */
  author?: string;
}
