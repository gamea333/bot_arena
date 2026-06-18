import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import heroArena from "@/assets/hero-arena.jpg";
import roboRace from "@/assets/robo-race.jpg";
import lineFollower from "@/assets/line-follower.jpg";
import rcRacing from "@/assets/rc-racing.jpg";
import fpvDrone from "@/assets/fpv-drone.jpg";
import roboHockey from "@/assets/robo-hockey.jpg";
import roboWar from "@/assets/robo-war.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BotLeague — India's Ultimate Robotics Arena" },
      { name: "description", content: "Build. Compete. Rank. The national ecosystem for robotics arena — events, programs and national rankings for India's top engineers." },
      { property: "og:title", content: "BotLeague — India's Ultimate Robotics Arena" },
      { property: "og:description", content: "Build. Compete. Rank. The national ecosystem for robotics arena." },
    ],
  }),
  component: Landing,
});

const navItems = ["Events", "Programs", "Community", "Ranks"];

const upcoming = [
  { city: "Mumbai", date: "11/11/25", loc: "BKC", cat: "Lorem" },
  { city: "Delhi", date: "11/11/25", loc: "BKC", cat: "Lorem" },
];

const pastResults = [
  { title: "Bengaluru Regionals", sub: "Episode 13 · Season 2" },
  { title: "Hyderabad Open", sub: "Episode 12 · Season 2" },
  { title: "Chennai Showdown", sub: "Episode 11 · Season 2" },
];

const journey = [
  { step: "01", title: "Build Your Team", icon: "🛠" },
  { step: "02", title: "Compete Across India", icon: "🏛" },
  { step: "03", title: "Earn National Ranking", icon: "🏆" },
  { step: "04", title: "Join The League", icon: "👥" },
];

const whatIs = [
  { n: "1", title: "Structured Events", body: "From one-off events to a year-round competitive season." },
  { n: "2", title: "Digital Identity", body: "Your professional robotics legacy, tracked and verified." },
  { n: "3", title: "National Ranking", body: "Benchmark your skills against the best engineers in India." },
  { n: "4", title: "Career Pathway", body: "Turning arena victories into real-world industry opportunities." },
];

const categories = [
  { name: "Mini Makers", desc: "Where Creativity Meets Logic.", icon: "Ⓜ" },
  { name: "Junior Innovators", desc: "Engineering & Strategy Fundamentals.", icon: "💡" },
  { name: "Young Engineers", desc: "Advanced Wireless & Autonomous Control.", icon: "⚙" },
  { name: "Robo Minds", desc: "Elite Professional Sports & Robotics.", icon: "🧠" },
];

const disciplines = [
  { name: "Robo Race", img: roboRace },
  { name: "Line Follower", img: lineFollower },
  { name: "RC Racing", img: rcRacing },
  { name: "FPV Drone Racing & Aeromodelling", img: fpvDrone },
  { name: "Robo Hockey", img: roboHockey },
  { name: "Robo War", img: roboWar },
];

const advantages = [
  { icon: "🥇", title: "National Recognition", body: "Benchmark your skills on India's official robotics leaderboard." },
  { icon: "⚖", title: "Fair Judging", body: "Compete with confidence under standardized, expert-led evaluation." },
  { icon: "💼", title: "Career Ops", body: "Bridge the gap between arena victories and top-tier tech placements." },
  { icon: "⚡", title: "High-Energy Eco", body: "Join a nationwide community of elite innovators and robotics athletes." },
];

const leaderboard = [
  { rank: "#01", name: "Player Name", score: "508754" },
  { rank: "02", name: "Player Name", score: "22000" },
  { rank: "03", name: "Player Name", score: "20030" },
  { rank: "04", name: "Player Name", score: "19500" },
  { rank: "05", name: "Player Name", score: "15040" },
  { rank: "06", name: "Player Name", score: "13865" },
  { rank: "07", name: "Player Name", score: "10954" },
  { rank: "08", name: "Player Name", score: "9057" },
];

const sponsors = ["NIT DELHI", "INDIAN BIT", "NIT SILCHAR", "DELHI EV ROBO CO.", "IIT BOMBAY", "GENERAL ROBOTICS"];

const quickLinks = ["The Arena", "Episodes", "National Rankings", "Programs", "Rulebooks", "Join the Team", "Sponsorships", "Help Center", "Contact Us", "Legal"];

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Competitions />
      <Journey />
      <WhatIs />
      <Categories />
      <Disciplines />
      <Advantage />
      <JoinEcosystem />
      <Sponsors />
      <Footer />
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
        <a href="#" className="flex items-center gap-2">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary text-display text-sm font-black text-primary-foreground">B</div>
          <span className="text-display text-lg font-black tracking-widest">
            BOT<span className="text-primary">LEAGUE</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item, i) => (
            <a key={item} href={`#${item.toLowerCase()}`} className={`text-display text-sm font-bold tracking-wider transition-colors hover:text-primary ${i === 0 ? "border-b-2 border-primary pb-1 text-foreground" : "text-muted-foreground"}`}>
              {item}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Link to="/login" className="btn-outline text-xs">Login</Link>
          <Link to="/register" className="btn-primary text-xs">Register Now</Link>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden" aria-label="Menu">
          <div className="space-y-1.5">
            <span className="block h-0.5 w-6 bg-foreground" />
            <span className="block h-0.5 w-6 bg-foreground" />
            <span className="block h-0.5 w-6 bg-foreground" />
          </div>
        </button>
      </div>
      {open && (
        <div className="border-t border-border bg-background px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-display text-sm font-bold">{item}</a>
            ))}
            <Link to="/login" className="btn-outline text-xs">Login</Link>
            <Link to="/register" className="btn-primary text-xs">Register Now</Link>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroArena} alt="Robotics arena" width={1600} height={900} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:py-32 lg:py-44">
        <div className="absolute right-5 top-6 hidden items-center gap-3 rounded-md border border-border bg-background/80 px-4 py-2 backdrop-blur sm:flex">
          <span className="flex items-center gap-2 text-display text-xs font-bold">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            LIVE · Episode 14 · Bengaluru Regionals
          </span>
          <a href="#" className="text-display text-xs font-bold text-primary hover:underline">WATCH LIVE →</a>
        </div>
        <h1 className="text-display max-w-3xl text-5xl font-black leading-[0.95] sm:text-6xl md:text-7xl lg:text-8xl">
          India's Ultimate<br /><span className="text-primary">Robotics Arena</span>
        </h1>
        <p className="mt-6 max-w-md text-lg text-muted-foreground">
          Build. Compete. Rank. The National Ecosystem for Robotics Arena.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/register" className="btn-primary">Create Account</Link>
          <a href="#events" className="btn-outline">Explore Events</a>
        </div>
      </div>
    </section>
  );
}

function Competitions() {
  return (
    <section id="events" className="border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-20">
        <h2 className="text-display text-3xl font-black sm:text-4xl md:text-5xl">Competitions & Events</h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <div>
            <h3 className="text-display mb-4 text-sm font-bold tracking-widest text-primary">LIVE NOW</h3>
            <div className="panel p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-display text-lg font-bold">Bengaluru Regionals</div>
                  <div className="text-sm text-muted-foreground">Lorem Ipsum</div>
                </div>
                <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">Ongoing</span>
              </div>
              <div className="mt-5 h-px bg-primary/40" />
              <Bracket />
            </div>
          </div>
          <div>
            <h3 className="text-display mb-4 text-sm font-bold tracking-widest text-muted-foreground">UPCOMING</h3>
            <div className="space-y-4">
              {upcoming.map((e) => (
                <div key={e.city} className="panel p-5">
                  <div className="text-display text-lg font-bold">Event in {e.city}</div>
                  <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
                    <div><div className="font-bold">Date</div><div className="text-muted-foreground">{e.date}</div></div>
                    <div><div className="font-bold">Location</div><div className="text-muted-foreground">{e.loc}</div></div>
                    <div><div className="font-bold">Category</div><div className="text-muted-foreground">{e.cat}</div></div>
                  </div>
                  <button className="btn-primary mt-5 w-full text-sm">Register</button>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-display mb-4 text-sm font-bold tracking-widest text-muted-foreground">PAST RESULTS</h3>
            <div className="panel divide-y divide-border">
              {pastResults.map((r) => (
                <div key={r.sub} className="p-5">
                  <div className="text-display text-base font-bold">{r.title}</div>
                  <div className="text-sm text-muted-foreground">{r.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Bracket() {
  return (
    <svg viewBox="0 0 280 180" className="mt-4 w-full" aria-hidden>
      <g fill="oklch(0.3 0.012 260)" stroke="oklch(0.68 0.22 25 / 0.6)" strokeWidth="1">
        <rect x="0" y="6" width="70" height="22" rx="3" />
        <rect x="0" y="38" width="70" height="22" rx="3" />
        <rect x="0" y="120" width="70" height="22" rx="3" />
        <rect x="0" y="152" width="70" height="22" rx="3" />
        <rect x="105" y="22" width="70" height="22" rx="3" />
        <rect x="105" y="136" width="70" height="22" rx="3" />
        <rect x="210" y="79" width="70" height="22" rx="3" />
      </g>
      <g stroke="oklch(0.68 0.22 25 / 0.7)" strokeWidth="1" fill="none">
        <path d="M70 17 H90 V33 H105" />
        <path d="M70 49 H90 V33" />
        <path d="M70 131 H90 V147 H105" />
        <path d="M70 163 H90 V147" />
        <path d="M175 33 H195 V90 H210" />
        <path d="M175 147 H195 V90" />
      </g>
    </svg>
  );
}

function Journey() {
  return (
    <section className="border-t border-border bg-card/40">
      <div className="mx-auto max-w-7xl px-5 py-20 text-center">
        <div className="text-display text-sm font-bold tracking-widest text-primary">USER JOURNEY</div>
        <h2 className="text-display mt-2 text-3xl font-black sm:text-4xl md:text-5xl">Your Path To The League</h2>
        <p className="mt-3 text-sm text-muted-foreground">From your first build to a national ranking — four steps to the arena.</p>
        <div className="relative mt-16 grid grid-cols-2 gap-y-12 md:grid-cols-4">
          <div className="absolute left-[12.5%] right-[12.5%] top-10 hidden h-px bg-accent/50 md:block" />
          {journey.map((j) => (
            <div key={j.step} className="relative flex flex-col items-center px-2">
              <div className="grid h-20 w-20 place-items-center rounded-full border-2 border-accent bg-background text-3xl shadow-[0_0_24px_oklch(0.55_0.22_265/0.4)]">
                {j.icon}
              </div>
              <div className="text-display mt-4 text-xs font-bold tracking-widest text-primary">STEP {j.step}</div>
              <div className="text-display mt-1 text-sm font-bold uppercase">{j.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatIs() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-20">
        <h2 className="text-display text-3xl font-black sm:text-4xl md:text-5xl">What is BotLeague?</h2>
        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1fr_auto]">
          <div className="grid gap-8 sm:grid-cols-2">
            {whatIs.map((w) => (
              <div key={w.n}>
                <div className="text-display text-2xl font-black text-primary">{w.n}.</div>
                <div className="text-display mt-1 text-lg font-bold uppercase">{w.title}</div>
                <p className="mt-2 text-sm text-muted-foreground">{w.body}</p>
              </div>
            ))}
          </div>
          <CircuitArt />
        </div>
      </div>
    </section>
  );
}

function CircuitArt() {
  return (
    <svg viewBox="0 0 220 220" className="hidden h-56 w-56 text-muted-foreground/50 lg:block" fill="none" stroke="currentColor" strokeWidth="1">
      <circle cx="110" cy="110" r="32" />
      <path d="M110 78 V40 H60" /><circle cx="60" cy="40" r="3" fill="currentColor" />
      <path d="M110 142 V180 H170" /><circle cx="170" cy="180" r="3" fill="currentColor" />
      <path d="M78 110 H30" /><circle cx="30" cy="110" r="3" fill="currentColor" />
      <path d="M142 110 H190" /><circle cx="190" cy="110" r="3" fill="currentColor" />
      <rect x="20" y="20" width="30" height="22" rx="2" />
      <rect x="170" y="20" width="30" height="22" rx="2" />
      <rect x="20" y="178" width="30" height="22" rx="2" />
      <rect x="170" y="178" width="30" height="22" rx="2" />
    </svg>
  );
}

function Categories() {
  return (
    <section id="programs" className="border-t border-border bg-card/40">
      <div className="mx-auto max-w-7xl px-5 py-20">
        <h2 className="text-display text-3xl font-black sm:text-4xl md:text-5xl">Categories</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => (
            <div key={c.name} className={`panel group relative overflow-hidden p-5 transition-all hover:border-primary/60 ${i === 0 ? "border-primary/60" : ""}`}>
              <div className="text-3xl text-primary">{c.icon}</div>
              <div className="text-display mt-4 text-lg font-bold uppercase">{c.name}</div>
              <p className="mt-1 text-xs text-muted-foreground">{c.desc}</p>
              <a href="#" className="text-display mt-4 inline-flex items-center gap-1 text-xs font-bold text-primary">LEARN MORE →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Disciplines() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-20">
        <div className="text-display text-sm font-bold tracking-widest text-primary">SPORTS</div>
        <h2 className="text-display mt-2 text-3xl font-black sm:text-4xl md:text-5xl">Competition Disciplines</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {disciplines.map((d) => (
            <div key={d.name} className="group relative aspect-square overflow-hidden rounded-md border border-border">
              <img src={d.img} alt={d.name} width={512} height={512} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              <div className="text-display absolute bottom-3 left-3 right-3 text-sm font-bold uppercase">{d.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Advantage() {
  return (
    <section id="ranks" className="border-t border-border bg-card/40">
      <div className="mx-auto max-w-7xl px-5 py-20">
        <div className="text-display text-sm font-bold tracking-widest text-primary">WHY REGISTER?</div>
        <h2 className="text-display mt-2 text-3xl font-black sm:text-4xl md:text-5xl">The League Advantage</h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="grid gap-7 sm:grid-cols-2">
            {advantages.map((a) => (
              <div key={a.title} className="flex gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md border border-primary/40 bg-primary/10 text-2xl text-primary">{a.icon}</div>
                <div className="min-w-0">
                  <div className="text-display text-base font-bold uppercase">{a.title}</div>
                  <p className="mt-1 text-sm text-muted-foreground">{a.body}</p>
                </div>
              </div>
            ))}
          </div>
          <Leaderboard />
        </div>
      </div>
    </section>
  );
}

function Leaderboard() {
  return (
    <div className="panel p-5">
      <div className="text-display text-center text-sm font-bold tracking-widest text-muted-foreground">LEADERBOARD</div>
      <div className="mt-5 rounded-md border border-primary/40 bg-primary/10 p-4 text-center">
        <div className="text-display text-xs font-bold text-muted-foreground">{leaderboard[0].rank} · {leaderboard[0].name}</div>
        <div className="text-display mt-1 text-3xl font-black text-primary">{leaderboard[0].score}</div>
      </div>
      <div className="mt-4 space-y-2">
        {leaderboard.slice(1).map((p) => (
          <div key={p.rank} className="flex items-center justify-between rounded-md border border-border bg-background/50 px-4 py-2 text-sm">
            <span className="text-display w-7 font-bold text-muted-foreground">{p.rank}</span>
            <span className="flex-1 truncate">{p.name}</span>
            <span className="text-display font-bold text-primary">{p.score}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function JoinEcosystem() {
  return (
    <section id="community" className="border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-20">
        <h2 className="text-display text-3xl font-black sm:text-4xl md:text-5xl">Join The Ecosystem</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {["Become a Judge", "Volunteer", "Community Member"].map((role) => (
            <form key={role} className="panel p-6" onSubmit={(e) => e.preventDefault()}>
              <div className="text-display text-center text-sm font-bold uppercase tracking-widest">{role}</div>
              <div className="mt-5 space-y-3">
                <input className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm outline-none placeholder:text-muted-foreground focus:border-primary" placeholder="Name" />
                <input className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm outline-none placeholder:text-muted-foreground focus:border-primary" placeholder="Location" />
                <input className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm outline-none placeholder:text-muted-foreground focus:border-primary" placeholder="Enroll" />
              </div>
              <button className="btn-primary mt-5 w-full text-sm">Sign Up</button>
            </form>
          ))}
        </div>
      </div>
    </section>
  );
}

function Sponsors() {
  return (
    <section className="border-t border-border bg-card/40">
      <div className="mx-auto max-w-7xl px-5 py-16">
        <div className="text-display text-sm font-bold tracking-widest text-muted-foreground">SPONSORS</div>
        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {sponsors.map((s) => (
            <div key={s} className="flex items-center gap-3 opacity-70 transition-opacity hover:opacity-100">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-border bg-background text-xs">⬢</div>
              <span className="text-display text-xs font-bold leading-tight">{s}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1fr_auto_auto]">
        <div className="flex items-center gap-2">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary text-display text-sm font-black text-primary-foreground">B</div>
          <span className="text-display text-lg font-black tracking-widest">BOT<span className="text-primary">LEAGUE</span></span>
        </div>
        <div>
          <div className="text-display text-xs font-bold tracking-widest text-muted-foreground">QUICK LINKS</div>
          <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
            {quickLinks.map((l) => (
              <a key={l} href="#" className="text-muted-foreground transition-colors hover:text-primary">{l}</a>
            ))}
          </div>
        </div>
        <div>
          <div className="text-display text-xs font-bold tracking-widest text-muted-foreground">SOCIAL MEDIA</div>
          <div className="mt-4 flex gap-3">
            {["YT", "IG", "FB", "X"].map((s) => (
              <a key={s} href="#" className="text-display grid h-10 w-10 place-items-center rounded-md border border-border text-xs font-bold transition-colors hover:border-primary hover:text-primary">{s}</a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} BotLeague. Build · Compete · Rank.
      </div>
    </footer>
  );
}
