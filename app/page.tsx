import {
  ArrowDown,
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
import ShaderAnimation from "@/components/ui/iridescent-braided-shader";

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

export default function Home() {
  return (
    <div id="top" className="relative min-h-dvh w-full overflow-x-clip bg-black text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-black"
      >
        Skip to content
      </a>

      {/* Persistent atmospheric shader backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <ShaderAnimation />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.08)_0%,rgba(0,0,0,0.68)_75%,rgba(0,0,0,0.92)_100%)]" />
      </div>

      {/* Minimal top navigation */}
      <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
        <a
          href="#top"
          className="font-display text-lg font-black italic tracking-tight text-white text-neon-sm"
        >
          open wrapped
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 text-xs font-semibold tracking-wide text-zinc-300 md:flex"
        >
          <a href="#how-it-works" className="transition-colors hover:text-white">
            How it works
          </a>
          <a href="#platforms" className="transition-colors hover:text-white">
            Platforms
          </a>
          <a href="#wrapped-story" className="transition-colors hover:text-white">
            Story slides
          </a>
          <a href="#privacy" className="transition-colors hover:text-white">
            Privacy
          </a>
        </nav>

        <a
          href="#platforms"
          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-cyan-200/35 bg-white/10 px-4 py-1.5 text-xs font-bold italic text-white backdrop-blur-md transition-colors hover:border-cyan-200/70 hover:bg-white/20"
        >
          <span>Get my Wrapped</span>
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </a>
      </header>

      <main id="main-content" className="relative z-10">
        {/* Hero section preserving the signature open wrapped neon lockup */}
        <section className="flex min-h-[calc(100dvh-4.75rem)] w-full flex-col items-center justify-center px-2 pb-12 pt-4 text-center sm:px-4">
          <h1 className="flex w-full flex-col items-center justify-center text-center text-white">
            <span className="-mb-[clamp(0.15rem,0.55vw,0.55rem)] block px-[0.08em] font-sans text-[clamp(1.125rem,0.45rem+2.3vw,2.75rem)] font-bold italic leading-[0.9] tracking-[0.1em] text-neon-sm">
              open
            </span>
            <span className="block px-[0.04em] font-display text-[clamp(4.25rem,0.75rem+19.5vw,26rem)] font-black italic leading-[0.82] tracking-[-0.045em] [-webkit-text-stroke:0.014em_rgba(255,255,255,0.9)] text-neon-lg">
              wrapped
            </span>
          </h1>

          <p className="mt-6 max-w-2xl px-4 font-display text-[clamp(1.125rem,0.85rem+1.2vw,1.75rem)] font-black italic tracking-tight text-white text-neon-sm">
            One Wrapped for everything you listen to.
          </p>

          <p className="mt-3 max-w-xl px-4 text-sm leading-relaxed text-zinc-200 sm:text-base">
            An open-source, privacy-first web app that merges your listening
            history across Spotify, Apple Music, YouTube Music, and more into
            one year in review—in under 5 minutes.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 px-4">
            <a
              href="#platforms"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-black italic tracking-tight text-black shadow-[0_0_30px_rgba(153,230,255,0.55)] transition-transform hover:scale-[1.03] active:scale-[0.99] sm:text-base"
            >
              <span>Get my Wrapped</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 bg-black/50 px-6 py-3 text-sm font-bold italic text-white backdrop-blur-md transition-colors hover:border-cyan-200/60 hover:bg-white/10"
            >
              <span>How it works</span>
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 text-xs font-medium text-zinc-300">
            <li>Under 5 min setup</li>
            <li aria-hidden="true" className="text-cyan-200/60">
              •
            </li>
            <li>100k events processed &lt; 60s</li>
            <li aria-hidden="true" className="text-cyan-200/60">
              •
            </li>
            <li>One-click export &amp; delete</li>
          </ul>
        </section>

        {/* Darker backdrop gradient for crisp readability below the fold */}
        <div className="relative bg-gradient-to-b from-black/35 via-black/82 to-black/95">
          {/* 01 · How it works */}
          <section
            id="how-it-works"
            aria-labelledby="how-heading"
            className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
          >
            <div className="mb-10 max-w-2xl">
              <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.26em] text-cyan-200/80">
                01 · How it works
              </p>
              <h2
                id="how-heading"
                className="font-display text-[clamp(2.25rem,1rem+5vw,4.5rem)] font-black italic leading-[0.9] tracking-[-0.04em] text-white text-neon-heading"
              >
                no partial recaps
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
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
                      <h3 className="mt-4 font-display text-2xl font-black italic tracking-tight text-white text-neon-sm">
                        {item.title}
                      </h3>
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
              <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.26em] text-cyan-200/80">
                04 · Privacy &amp; principles
              </p>
              <h2
                id="privacy-heading"
                className="font-display text-[clamp(2.25rem,1rem+5vw,4.5rem)] font-black italic leading-[0.9] tracking-[-0.04em] text-white text-neon-heading"
              >
                your history stays yours
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                No music playback bloat, no creepy tracking, and full WCAG AA
                accessibility including reduced-motion support across slides.
              </p>
            </div>

            <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {PRIVACY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <li
                    key={pillar.title}
                    className="neon-card rounded-2xl p-6"
                  >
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
        </div>
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-black/95 px-4 py-10 sm:px-6">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-lg font-black italic tracking-tight text-white text-neon-sm">
              open wrapped
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Open source · MIT License · Privacy-first listening recap
            </p>
          </div>
          <p className="text-xs italic text-zinc-400">
            open-wrapped is not affiliated with Spotify, Apple, Google or
            YouTube.
          </p>
        </div>
      </footer>
    </div>
  );
}
