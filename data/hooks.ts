import type { Hook } from "@/lib/types";

const KARANB = "https://github.com/karanb192/claude-code-hooks/tree/main/plugins";

export const hooks: Hook[] = [
  // Security
  {
    id: "block-dangerous-commands",
    name: "Block Dangerous Commands",
    category: "Security",
    description:
      "Blocks dangerous shell commands such as rm -rf ~, fork bombs, curl | sh and force pushes to main before they run.",
    repoUrl: `${KARANB}/block-dangerous-commands`,
    event: "PreToolUse",
    author: "karanb192",
  },
  {
    id: "protect-secrets",
    name: "Protect Secrets",
    category: "Security",
    description:
      "Prevents Claude from reading, modifying or exfiltrating sensitive files like .env, SSH keys and cloud credentials.",
    repoUrl: `${KARANB}/protect-secrets`,
    event: "PreToolUse",
    author: "karanb192",
  },
  {
    id: "lasso-claude-hooks",
    name: "Lasso Claude Hooks",
    category: "Security",
    description:
      "Scans tool outputs for 50+ prompt injection patterns, including instruction overrides, jailbreaks and encoded payloads, and warns Claude.",
    repoUrl: "https://github.com/lasso-security/claude-hooks",
    event: "PostToolUse",
    author: "lasso-security",
  },
  {
    id: "claude-code-safety-net",
    name: "Claude Code Safety Net",
    category: "Security",
    description:
      "A safety net that catches destructive git and filesystem commands before they execute.",
    repoUrl: "https://github.com/kenryu42/claude-code-safety-net",
    event: "PreToolUse",
    author: "kenryu42",
  },

  // Formatting & Linting
  {
    id: "format-code",
    name: "Format Code",
    category: "Formatting & Linting",
    description:
      "Auto-formats Python with ruff and JS/TS/HTML/JSON/Markdown/YAML with Prettier after every Write or Edit.",
    repoUrl: `${KARANB}/format-code`,
    event: "PostToolUse",
    author: "karanb192",
  },
  {
    id: "decider-claude-hooks",
    name: "Clean Code Hooks",
    category: "Formatting & Linting",
    description:
      "Hooks that enforce clean code practices with automatic formatting, linting and code quality gates.",
    repoUrl: "https://github.com/decider/claude-hooks",
    event: "PostToolUse",
    author: "decider",
  },

  // Testing
  {
    id: "tdd-guard",
    name: "TDD Guard",
    category: "Testing",
    description:
      "Monitors file operations in real time and blocks changes that violate test-driven development principles.",
    repoUrl: "https://github.com/nizos/tdd-guard",
    event: "PreToolUse",
    author: "nizos",
  },
  {
    id: "protect-tests",
    name: "Protect Tests",
    category: "Testing",
    description:
      "Stops \"fake green\" runs by blocking Claude from deleting, renaming away or skip-disabling tests instead of fixing code.",
    repoUrl: `${KARANB}/protect-tests`,
    event: "PreToolUse",
    author: "karanb192",
  },

  // Git & Workflow
  {
    id: "git-safety",
    name: "Git Safety",
    category: "Git & Workflow",
    description:
      "Branch-aware git guardrails: blocks pushes to main, protected-branch deletion and destructive gh CLI actions.",
    repoUrl: `${KARANB}/git-safety`,
    event: "PreToolUse",
    author: "karanb192",
  },
  {
    id: "auto-stage",
    name: "Auto Stage",
    category: "Git & Workflow",
    description:
      "Automatically git-stages files after Claude modifies them, so git status shows exactly what Claude touched.",
    repoUrl: `${KARANB}/auto-stage`,
    event: "PostToolUse",
    author: "karanb192",
  },
  {
    id: "claude-code-guardrails",
    name: "Claude Code Guardrails",
    category: "Git & Workflow",
    description:
      "Prevents accidental code loss with branch protection, automatic checkpointing and safe commit squashing.",
    repoUrl: "https://github.com/wangbooth/Claude-Code-Guardrails",
    event: "PreToolUse",
    author: "wangbooth",
  },

  // Notifications
  {
    id: "claude-code-toast",
    name: "Claude Code Toast",
    category: "Notifications",
    description:
      "Shows a macOS toast notification when Claude Code is waiting for your response.",
    repoUrl: "https://github.com/eyalzh/claude-code-toast",
    event: "Notification",
    author: "eyalzh",
  },
  {
    id: "notify-permission",
    name: "Notify Permission",
    category: "Notifications",
    description:
      "Sends a Slack alert with project and session details when Claude needs your input or approval.",
    repoUrl: `${KARANB}/notify-permission`,
    event: "Notification",
    author: "karanb192",
  },

  // Logging & Observability
  {
    id: "multi-agent-observability",
    name: "Multi-Agent Observability",
    category: "Logging & Observability",
    description:
      "A real-time dashboard that captures hook events across concurrent agents, tracing every tool call and lifecycle event.",
    repoUrl: "https://github.com/disler/claude-code-hooks-multi-agent-observability",
    author: "disler",
  },
  {
    id: "session-logger",
    name: "Session Logger",
    category: "Logging & Observability",
    description:
      "Writes a durable Markdown log of every session: working directory, git repo, files touched and bash commands.",
    repoUrl: `${KARANB}/session-logger`,
    event: "PostToolUse",
    author: "karanb192",
  },
  {
    id: "claude-code-hooks-mastery",
    name: "Claude Code Hooks Mastery",
    category: "Logging & Observability",
    description:
      "Reference implementation of every hook lifecycle event, logging captured JSON payloads, plus TTS and transcript extraction.",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
    author: "disler",
  },

  // Context & Session
  {
    id: "post-compact-reminder",
    name: "Post-Compact Reminder",
    category: "Context & Session",
    description:
      "Detects context compaction and injects a reminder to re-read AGENTS.md, preventing rule amnesia in long sessions.",
    repoUrl: "https://github.com/Dicklesworthstone/post_compact_reminder",
    author: "Dicklesworthstone",
  },
  {
    id: "dead-end-registry",
    name: "Dead-End Registry",
    category: "Context & Session",
    description:
      "Remembers approaches you tried and reverted, and warns before Claude retries them.",
    repoUrl: `${KARANB}/dead-end-registry`,
    event: "UserPromptSubmit",
    author: "karanb192",
  },
];
