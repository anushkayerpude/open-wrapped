import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Layers,
  Lock,
  ShieldCheck,
  Sparkles,
  Trash2,
} from "lucide-react";
import { PlatformsSection } from "@/components/home/platforms-section";
import { WrappedSlidesPreview } from "@/components/home/wrapped-slides-preview";
import { ShaderAnimation } from "@/components/ui/shader-animation";

export const metadata: Metadata = {
  title: "Get my Wrapped — open wrapped",
  description:
    "Connect your music platforms, preview the 10-slide Wrapped story, and review privacy-first guarantees.",
};

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Connect or upload",
    description:
      "Link Spotify, Apple Music, or Last.fm via OAuth, or drop in Google Takeout and Amazon exports with step-by-step guidance.",
    icon: Layers,
  },
  {
    step: "02",
    title: "Match & deduplicate",
    description:
      "Every play normalizes into a unified ListenEvent—matched across platforms via ISRC first, then MusicBrainz and fuzzy matching.",
    icon: Sparkles,
  },
  {
    step: "03",
    title: "Swipe & share",
    description:
      "Explore your 10-slide year in review in under 5 minutes, export shareable image cards, or delete your data anytime.",
    icon: Clock,
  },
];

const PRIVACY_PILLARS = [
  {
    title: "Encrypted & minimal",
    description:
      "OAuth tokens and listening events are encrypted at rest with minimal data retention—and nothing sold or shared.",
    icon: Lock,
  },
  {
    title: "One-click full deletion",
    description:
      "Export your unified history or permanently wipe every connected account and imported file whenever you choose.",
    icon: Trash2,
  },
  {
    title: "ToS-safe & open source",
    description:
      "Zero scraping. Uses official APIs and user-owned exports, with GDPR/CCPA consent and full open-source transparency.",
    icon: ShieldCheck,
  },
];

export default function StartPage() {
  return (
    <div className="relative min-h-dvh w-full overflow-x-clip bg-black text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-black"
      >
        Skip to content
      </a>

      {/* Direct shader background with no opaque overlay layer */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <ShaderAnimation className="h-full w-full" />
      </div>

      {/* Minimal top navigation */}
      <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-display text-lg font-black italic tracking-tight text-white text-neon-sm"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span>open wrapped</span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 text-xs font-semibold tracking-wide text-zinc-200 md:flex"
        >
          <a href="#how-it-works" className="transition-colors hover:text-white">
            How it works
          </a>
          <a href="#platforms" className="transition-colors hover:text-white">
            Platforms
          </a>
          <a
            href="#wrapped-story"
            className="transition-colors hover:text-white"
          >
            Story slides
          </a>
          <a href="#privacy" className="transition-colors hover:text-white">
            Privacy
          </a>
        </nav>

        <a
          href="#platforms"
          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-cyan-200/40 bg-white/10 px-4 py-1.5 text-xs font-bold italic text-white backdrop-blur-md transition-colors hover:border-cyan-200/75 hover:bg-white/20"
        >
          <span>Choose platforms</span>
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </a>
      </header>

      <main id="main-content" className="relative z-10">
        {/* 01 · How it works */}
        <section
          id="how-it-works"
          aria-labelledby="how-heading"
          className="mx-auto w-full max-w-6xl px-4 pb-20 pt-10 sm:px-6 sm:pb-28 sm:pt-16"
        >
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.26em] text-cyan-200/90">
              01 · How it works
            </p>
            <h1
              id="how-heading"
              className="font-display text-[clamp(2.5rem,1rem+5.5vw,5rem)] font-black italic leading-[0.9] tracking-[-0.04em] text-white text-neon-heading"
            >
              no partial recaps
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-200 sm:text-base">
              Built for multi-platform listeners, service switchers, and
              privacy-conscious music fans who want one complete story.
            </p>
          </div>

          <ol className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {WORKFLOW_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.step}
                  className="neon-card flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold tracking-widest text-cyan-200">
                        STEP {item.step}
                      </span>
                      <Icon
                        className="size-5 text-cyan-200/85"
                        aria-hidden="true"
                      />
                    </div>
                    <h2 className="mt-4 font-display text-2xl font-black italic tracking-tight text-white text-neon-sm">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* 02 · Supported platforms & interactive stack picker */}
        <PlatformsSection />

        {/* 03 · 10-slide Wrapped preview */}
        <WrappedSlidesPreview />

        {/* 04 · Privacy & principles */}
        <section
          id="privacy"
          aria-labelledby="privacy-heading"
          className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
        >
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.26em] text-cyan-200/90">
              04 · Privacy &amp; principles
            </p>
            <h2
              id="privacy-heading"
              className="font-display text-[clamp(2.25rem,1rem+5vw,4.5rem)] font-black italic leading-[0.9] tracking-[-0.04em] text-white text-neon-heading"
            >
              your history stays yours
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-200 sm:text-base">
              No music playback bloat, no creepy tracking, and full WCAG AA
              accessibility including reduced-motion support across slides.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {PRIVACY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <li key={pillar.title} className="neon-card rounded-2xl p-6">
                  <Icon
                    className="size-5 text-cyan-200"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-display text-xl font-black italic tracking-tight text-white text-neon-sm">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                    {pillar.description}
                  </p>
                </li>
              );
            })}
          </ul>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/15 px-4 py-10 sm:px-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-lg font-black italic tracking-tight text-white text-neon-sm">
              open wrapped
            </p>
            <p className="mt-1 text-xs text-zinc-300">
              Open source · MIT License · Privacy-first listening recap
            </p>
          </div>
          <p className="text-xs italic text-zinc-300">
            open-wrapped is not affiliated with Spotify, Apple, Google or
            YouTube.
          </p>
        </div>
      </footer>
    </div>
  );
}
