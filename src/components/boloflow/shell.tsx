import { Link, useRouterState } from "@tanstack/react-router";
import { FlaskConical, Mic, Disc3 } from "lucide-react";
import type { ReactNode } from "react";

const LINKS = [
  { to: "/", label: "Dictate", icon: Mic },
  { to: "/record", label: "Record", icon: Disc3 },
  { to: "/lab", label: "Lab", icon: FlaskConical },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (state) => state.location.pathname });
  return (
    <div className="min-h-screen bg-bg text-ink">
      <div className="mx-auto flex min-h-screen max-w-6xl">
        <aside className="hidden w-60 shrink-0 flex-col border-r border-line bg-surface md:flex">
          <Brand />
          <nav className="flex flex-col gap-1 px-3">
            {LINKS.map((item) => (
              <NavLink key={item.to} {...item} active={path === item.to} />
            ))}
          </nav>
          <p className="mt-auto px-5 py-6 text-sm leading-relaxed text-muted">
            Audio is not uploaded. A browser tab cannot type into other apps, so the note lives here.
          </p>
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex items-center justify-between border-b border-line px-4 py-3 md:hidden">
            <Brand compact />
          </header>
          <main className="flex-1 px-4 pt-5 pb-28 md:px-8 md:pt-8 md:pb-32">{children}</main>
        </div>
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-20 flex border-t border-line bg-surface md:hidden">
        {LINKS.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`flex min-h-14 flex-1 flex-col items-center justify-center gap-1 text-xs ${
              path === item.to ? "text-accent" : "text-muted"
            }`}
          >
            <item.icon className="size-5" aria-hidden="true" />
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${compact ? "" : "px-5 py-6"}`}>
      <span className="flex size-9 items-center justify-center rounded-full bg-ink text-bg">
        <Mic className="size-4" aria-hidden="true" />
      </span>
      <span>
        <span className="block font-display text-xl leading-none">BoloFlow</span>
        <span className="mt-1 block text-sm text-muted">বলো, তারপর ছাড়ো</span>
      </span>
    </div>
  );
}

function NavLink({
  to,
  label,
  icon: Icon,
  active,
}: {
  to: "/" | "/record" | "/lab";
  label: string;
  icon: typeof Mic;
  active: boolean;
}) {
  return (
    <Link
      to={to}
      className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm ${
        active ? "bg-ink text-bg" : "text-ink hover:bg-bg"
      }`}
    >
      <Icon className="size-4" aria-hidden="true" />
      {label}
    </Link>
  );
}
