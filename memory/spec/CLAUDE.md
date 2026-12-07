# HookHub: MVP Spec

> Status: Draft v0.1 (MVP). Scope: **display hooks only**.

## 1. Overview

**HookHub** is a website for discovering useful open-source **Claude Code hooks**. Developers can browse a curated catalog of hooks and jump straight to the GitHub repository that contains each one.

### What is a Claude Code hook?
A hook is a user-defined shell command, HTTP endpoint or LLM prompt. Claude Code runs it automatically at a specific point in its lifecycle. Hooks are configured in `settings.json` and attached to an **event**, optionally filtered by a tool `matcher` (for example `Edit|Write`). Common events:

| Event | When it fires | Typical use |
|---|---|---|
| `PreToolUse` | Before a tool call runs; can deny it | Block dangerous shell commands, protect files |
| `PostToolUse` | After a tool call completes | Auto-format or lint edited files |
| `UserPromptSubmit` | When the user submits a prompt | Inject context, validate prompts |
| `Notification` | When Claude Code sends a notification | Desktop or Slack alerts |
| `Stop` | When Claude finishes a turn | Run tests, summarize, log |
| `SessionStart` | When a session begins | Load project context |

Hooks are shared in GitHub repositories, either as standalone repos or inside curated collections. HookHub indexes them in one place.

## 2. MVP goal and scope

**Goal:** a single page that displays a curated list of hooks in a grid, with enough information for a visitor to decide whether to open the repo.

### In scope
- A read-only home page (`/`) that lists all hooks as cards in a responsive grid.
- Each card shows the hook's **name, category, description and a link to its GitHub repo**.
- Hook data comes from a static, hand-curated file in the repo.

### Out of scope (post-MVP)
- Search, filtering or sorting
- Hook detail pages
- User accounts, auth, submissions or voting
- Fetching data or metadata (stars, last updated) from the GitHub API
- Install or copy-config buttons

## 3. Data model

```ts
// lib/types.ts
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
  id: string;          // kebab-case slug, unique
  name: string;        // display name
  category: Category;  // exactly one category
  description: string; // 1–2 sentences, plain text, ≤ 200 chars
  repoUrl: string;     // https://github.com/<owner>/<repo>[/...]
  event?: HookEvent;   // optional: primary lifecycle event
  author?: string;     // optional: GitHub owner, shown as "by <author>"
}
```

**Required fields:** `id`, `name`, `category`, `description`, `repoUrl`.

## 4. Data source (MVP)

- File: `data/hooks.ts` exports `hooks: Hook[]`.
- Seed it with **12–20 real hooks** taken from these community collections:
  - https://github.com/hesreallyhim/awesome-claude-code
  - https://github.com/ithiria894/awesome-claude-code-hooks
  - https://github.com/karanb192/claude-code-hooks
  - https://github.com/CodyLunders/claude-code-hooks-library
  - https://github.com/normful/claude-code-curated-hooks
- Every entry must link to a real, public GitHub repo (or a path inside one). Do not invent repos.
- Try to include at least one hook per category.
- No database and no network calls at runtime. Because the data is static, the page prerenders fully, which avoids the `blocking-prerender-*` errors that `cacheComponents: true` raises.
- **Upgrade path:** a later version can load data from GitHub inside a `"use cache"` function without changing the `Hook` type.

## 5. UI / UX

### Home page (`/`)
1. **Header:** the title "HookHub", a tagline (for example "Discover open-source hooks for Claude Code") and a hook count ("18 hooks").
2. **Grid** of hook cards:
   - 1 column below `sm`, 2 columns at `sm`, 3 columns at `lg`.
   - Consistent gaps; cards in the same row have equal height.

### Hook card
- **Name** as the card heading.
- **Category** as a badge (pill), with one color per category.
- **Event** as a small monospace chip, only if `event` is set.
- **Description**, clamped to 3 lines.
- **"View on GitHub ↗"** link to `repoUrl`, opened with `target="_blank"` and `rel="noopener noreferrer"`.
- Optional "by `author`" line.

### Visual and accessibility requirements
- Supports light and dark mode using the theme tokens in `app/globals.css` (Tailwind v4 `@theme inline`).
- Uses Geist Sans for text and Geist Mono for event chips.
- Semantic markup: the grid is a `<ul>` and each card is an `<li>` containing an `<article>`.
- Links have visible focus states and descriptive accessible names, for example "View <name> on GitHub".
- Color contrast meets WCAG AA.

## 6. Technical approach

Stack: Next.js 16.5 (App Router), React 19.3, TypeScript, Tailwind CSS v4. Before writing Next.js code, read the bundled docs in `node_modules/next/dist/docs/`.

| File | Purpose |
|---|---|
| `lib/types.ts` | `Hook`, `Category`, `HookEvent` types |
| `data/hooks.ts` | Static seed data |
| `components/HookCard.tsx` | Presentational card (Server Component) |
| `app/page.tsx` | Replaces the starter page and renders the header and grid |
| `app/layout.tsx` | Update the metadata title and description to HookHub |

- Every component is a **Server Component**; no client JS is needed for the MVP.
- Imports use the `@/*` alias.
- No new dependencies.

## 7. Acceptance criteria

- [ ] `npm run build` succeeds with no `blocking-prerender` errors.
- [ ] `npm run lint` passes.
- [ ] `/` shows one card per entry in `data/hooks.ts`, and the header count matches.
- [ ] Every card shows its name, category, description and a working GitHub link.
- [ ] Every `repoUrl` starts with `https://github.com/` and resolves (HTTP 200).
- [ ] The grid is 1, 2 and 3 columns at 375px, 768px and 1280px widths.
- [ ] Light and dark mode are both readable.

## 8. Future roadmap

1. Search by name or description, plus filters by category and event.
2. Hook detail page with a ready-to-copy `settings.json` snippet.
3. Hook submissions via GitHub PR to `data/hooks.ts`, or a form.
4. GitHub metadata (stars, last commit, license) with caching.
5. Tags, multiple categories and sorting (popular, newest).

## 9. References

- Claude Code hooks reference: https://code.claude.com/docs/en/hooks
- Claude Code hooks guide: https://code.claude.com/docs/en/hooks-guide
- The community collections listed in section 4.
