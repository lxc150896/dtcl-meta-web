import Link from "next/link";
import type { ReactNode } from "react";

export const BRICKLY = {
  name: "Brickly",
  email: "lxc150896@gmail.com",
  siteUrl: "https://dtclmeta.vn",
  basePath: "/games/brickly",
  img: "/images/brickly",
  // Fill in when the app is live; an empty link shows "Coming soon".
  appStoreUrl: "",
  playStoreUrl: "",
  lastUpdated: "December 24, 2026",
};

type Tab = "home" | "privacy" | "support" | "terms";

export default function BricklyShell({ active, title, intro, children }: { active: Tab; title: string; intro?: ReactNode; children: ReactNode }) {
  const tab = (id: Tab, label: string) => (
    <Link href={id === "home" ? BRICKLY.basePath : `${BRICKLY.basePath}/${id}`} className={`rounded-full px-4 py-1.5 text-sm font-semibold ${active === id ? "bg-amber-400 text-zinc-900" : "text-zinc-300 hover:text-amber-300"}`}>
      {label}
    </Link>
  );
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-200">
      <div className="mx-auto max-w-3xl px-5 py-10">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link href={BRICKLY.basePath} className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 text-xl font-black text-zinc-900">B</span>
            <span className="text-xl font-black text-white">{BRICKLY.name}</span>
          </Link>
          <nav aria-label="Brickly pages" className="flex flex-wrap gap-1">{tab("home", "Home")}{tab("privacy", "Privacy")}{tab("terms", "Terms")}{tab("support", "Support")}</nav>
        </header>
        <h1 className="text-3xl font-black text-white">{title}</h1>
        {intro ? <div className="mt-3 text-zinc-300">{intro}</div> : null}
        <div className="mt-8 space-y-8">{children}</div>
        <footer className="mt-12 border-t border-white/10 pt-6 text-sm text-zinc-500">
          © 2026 {BRICKLY.name} · <a href={`mailto:${BRICKLY.email}`} className="hover:text-amber-300">{BRICKLY.email}</a> · <Link href="/" className="hover:text-amber-300">All apps</Link>
        </footer>
      </div>
    </main>
  );
}

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-6">
      <h2 className="mb-3 text-xl font-bold text-white">{title}</h2>
      <div className="space-y-3 leading-relaxed text-zinc-300">{children}</div>
    </section>
  );
}
