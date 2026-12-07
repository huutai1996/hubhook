import { HookCard } from "@/components/HookCard";
import { hooks } from "@/data/hooks";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-10 flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight">HookHub</h1>
        <p className="text-lg text-muted">
          Discover open-source hooks for Claude Code
        </p>
        <p className="text-sm text-muted">
          {hooks.length} {hooks.length === 1 ? "hook" : "hooks"}
        </p>
      </header>

      <main>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {hooks.map((hook) => (
            <li key={hook.id}>
              <HookCard hook={hook} />
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
