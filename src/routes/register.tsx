import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AuthShell, Field, Divider, inputCls } from "./login";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Register — BotLeague" },
      { name: "description", content: "Create your BotLeague account and join India's national robotics arena." },
      { property: "og:title", content: "Register — BotLeague" },
      { property: "og:description", content: "Create your BotLeague account and enter the arena." },
    ],
  }),
  component: RegisterPage,
});

const categories = ["Mini Makers", "Junior Innovators", "Young Engineers", "Robo Minds"];

function RegisterPage() {
  const [showPw, setShowPw] = useState(false);
  return (
    <AuthShell
      eyebrow="Join The League"
      title="Create Your Account"
      subtitle="Register your callsign — build your team, compete nationally, climb the ranks."
    >
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full Name">
            <input required placeholder="Arjun Mehta" className={inputCls} />
          </Field>
          <Field label="Team Name">
            <input required placeholder="Iron Circuit" className={inputCls} />
          </Field>
        </div>

        <Field label="Email">
          <input type="email" required placeholder="you@botleague.in" className={inputCls} />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="City">
            <input required placeholder="Bengaluru" className={inputCls} />
          </Field>
          <Field label="Category">
            <select required className={inputCls} defaultValue="">
              <option value="" disabled>Select</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Password">
          <div className="relative">
            <input type={showPw ? "text" : "password"} required placeholder="At least 8 characters" className={inputCls} />
            <button type="button" onClick={() => setShowPw((s) => !s)} className="text-display absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold tracking-widest text-muted-foreground hover:text-primary">
              {showPw ? "HIDE" : "SHOW"}
            </button>
          </div>
        </Field>

        <label className="flex items-start gap-2 text-xs text-muted-foreground">
          <input type="checkbox" required className="mt-0.5 h-4 w-4 accent-[oklch(0.68_0.22_25)]" />
          <span>I agree to the <a href="#" className="font-bold text-primary hover:underline">Rulebook</a> and <a href="#" className="font-bold text-primary hover:underline">Code of Conduct</a>.</span>
        </label>

        <button type="submit" className="btn-primary w-full">Create Account</button>
      </form>

      <Divider />

      <p className="text-center text-sm text-muted-foreground">
        Already in the league?{" "}
        <Link to="/login" className="text-display font-bold tracking-wider text-primary hover:underline">
          LOGIN →
        </Link>
      </p>
    </AuthShell>
  );
}
