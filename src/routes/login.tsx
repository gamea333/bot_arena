import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — BotLeague" },
      { name: "description", content: "Log in to your BotLeague account to manage your team, events and ranking." },
      { property: "og:title", content: "Login — BotLeague" },
      { property: "og:description", content: "Log in to your BotLeague account." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const [showPw, setShowPw] = useState(false);
  return (
    <AuthShell
      eyebrow="Welcome Back"
      title="Enter the Arena"
      subtitle="Log in to track your matches, rankings and registrations."
    >
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <Field label="Email">
          <input type="email" required placeholder="you@botleague.in" className={inputCls} />
        </Field>
        <Field label="Password">
          <div className="relative">
            <input type={showPw ? "text" : "password"} required placeholder="••••••••" className={inputCls} />
            <button type="button" onClick={() => setShowPw((s) => !s)} className="text-display absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold tracking-widest text-muted-foreground hover:text-primary">
              {showPw ? "HIDE" : "SHOW"}
            </button>
          </div>
        </Field>
        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 text-muted-foreground">
            <input type="checkbox" className="h-4 w-4 accent-[oklch(0.68_0.22_25)]" />
            Remember me
          </label>
          <a href="#" className="text-display font-bold tracking-wider text-primary hover:underline">FORGOT?</a>
        </div>
        <button type="submit" className="btn-primary w-full">Login</button>
      </form>

      <Divider />

      <p className="text-center text-sm text-muted-foreground">
        New to the league?{" "}
        <Link to="/register" className="text-display font-bold tracking-wider text-primary hover:underline">
          REGISTER NOW →
        </Link>
      </p>
    </AuthShell>
  );
}

export const inputCls =
  "w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary";

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-display mb-1.5 block text-[11px] font-bold tracking-widest text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}

export function Divider() {
  return (
    <div className="my-6 flex items-center gap-3">
      <div className="h-px flex-1 bg-border" />
      <span className="text-display text-[10px] font-bold tracking-widest text-muted-foreground">OR</span>
      <div className="h-px flex-1 bg-border" />
    </div>
  );
}

export function AuthShell({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      {/* Ambient arena glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-[oklch(0.6_0.2_260/0.25)] blur-3xl" />
        <div className="absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-[oklch(0.68_0.22_25/0.25)] blur-3xl" />
        <GridBg />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-md flex-col px-5 py-10">
        <Link to="/" className="text-display flex items-center gap-2 text-sm font-bold tracking-widest text-muted-foreground hover:text-primary">
          <span>←</span> BACK TO ARENA
        </Link>

        <div className="mt-10 flex items-center gap-2">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-primary text-display text-sm font-black text-primary-foreground">B</div>
          <span className="text-display text-xl font-black tracking-widest">
            BOT<span className="text-primary">LEAGUE</span>
          </span>
        </div>

        <div className="mt-8">
          <div className="text-display text-xs font-bold tracking-widest text-primary">{eyebrow}</div>
          <h1 className="text-display mt-2 text-4xl font-black leading-[1.05] sm:text-5xl">{title}</h1>
          <p className="mt-3 text-sm text-muted-foreground">{subtitle}</p>
        </div>

        <div className="panel mt-8 p-6 backdrop-blur sm:p-8">{children}</div>

        <p className="mt-auto pt-10 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} BotLeague. Build · Compete · Rank.
        </p>
      </div>
    </div>
  );
}

function GridBg() {
  return (
    <svg className="absolute inset-0 h-full w-full opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  );
}
