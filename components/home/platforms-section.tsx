"use client";

import { useRef, useState } from "react";
import { ArrowRight, Check, KeyRound, UploadCloud, X } from "lucide-react";

type ConnectionMode = "oauth" | "import" | "hybrid";
type FilterKey = "all" | "oauth" | "import" | "tier1" | "tier2";

interface PlatformItem {
  id: string;
  name: string;
  tier: "tier1" | "tier2";
  mode: ConnectionMode;
  modeLabel: string;
  region?: string;
  ingestion: string;
}

const PLATFORMS: PlatformItem[] = [
  {
    id: "spotify",
    name: "Spotify",
    tier: "tier1",
    mode: "hybrid",
    modeLabel: "OAuth + Extended Upload",
    ingestion:
      "Instant OAuth for recent plays and top items, plus extended streaming history upload for the full year.",
  },
  {
    id: "youtube-music",
    name: "YouTube Music",
    tier: "tier1",
    mode: "import",
    modeLabel: "Guided Import",
    ingestion:
      "Google Takeout upload with step-by-step instructions and drag-and-drop parsing.",
  },
  {
    id: "apple-music",
    name: "Apple Music",
    tier: "tier1",
    mode: "hybrid",
    modeLabel: "MusicKit + Export",
    ingestion:
      "MusicKit login for recent & heavy rotation, plus privacy data export for complete history.",
  },
  {
    id: "amazon-music",
    name: "Amazon Music",
    tier: "tier1",
    mode: "import",
    modeLabel: "Guided Import",
    ingestion:
      "Guided data export request upload (no public listening history API available).",
  },
  {
    id: "lastfm",
    name: "Last.fm / ListenBrainz",
    tier: "tier1",
    mode: "oauth",
    modeLabel: "Instant OAuth",
    ingestion:
      "OAuth or API scrobble history sync—also works as a catch-all across other players.",
  },
  {
    id: "deezer",
    name: "Deezer",
    tier: "tier2",
    mode: "oauth",
    modeLabel: "Instant OAuth",
    region: "Europe & LatAm",
    ingestion: "Public API OAuth connection for listening history.",
  },
  {
    id: "jiosaavn",
    name: "JioSaavn",
    tier: "tier2",
    mode: "import",
    modeLabel: "Guided Import",
    region: "India",
    ingestion: "Guided data export request upload.",
  },
  {
    id: "tidal",
    name: "Tidal",
    tier: "tier2",
    mode: "oauth",
    modeLabel: "Instant OAuth",
    region: "Global · Audiophile",
    ingestion: "OAuth connection with available API scopes.",
  },
  {
    id: "soundcloud",
    name: "SoundCloud",
    tier: "tier2",
    mode: "oauth",
    modeLabel: "Instant OAuth",
    region: "Global · Indie & DJs",
    ingestion: "OAuth connection for tracks, sets, and likes.",
  },
  {
    id: "tencent",
    name: "Tencent Music",
    tier: "tier2",
    mode: "import",
    modeLabel: "Export Support",
    region: "China · QQ / KuGou / Kuwo",
    ingestion: "Listening export import where supported.",
  },
  {
    id: "netease",
    name: "NetEase Cloud Music",
    tier: "tier2",
    mode: "import",
    modeLabel: "Export Support",
    region: "China",
    ingestion: "Listening export import where supported.",
  },
];

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All platforms" },
  { key: "tier1", label: "Launch (Tier 1)" },
  { key: "tier2", label: "Fast follow (Tier 2)" },
  { key: "oauth", label: "Instant OAuth" },
  { key: "import", label: "Guided Import" },
];

const TIER_3_LIST = [
  "Yandex Music",
  "Anghami",
  "Boomplay",
  "Audiomack",
  "Pandora",
  "Qobuz",
  "Bandcamp",
];

function matchesFilter(platform: PlatformItem, filter: FilterKey): boolean {
  if (filter === "all") return true;
  if (filter === "tier1") return platform.tier === "tier1";
  if (filter === "tier2") return platform.tier === "tier2";
  if (filter === "oauth") {
    return platform.mode === "oauth" || platform.mode === "hybrid";
  }
  return platform.mode === "import" || platform.mode === "hybrid";
}

export function PlatformsSection() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [selectedIds, setSelectedIds] = useState<string[]>([
    "spotify",
    "youtube-music",
  ]);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const visiblePlatforms = PLATFORMS.filter((p) => matchesFilter(p, filter));
  const selectedPlatforms = PLATFORMS.filter((p) => selectedIds.includes(p.id));

  const togglePlatform = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section
      id="platforms"
      aria-labelledby="platforms-heading"
      className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.26em] text-cyan-200/80">
            02 · Supported platforms
          </p>
          <h2
            id="platforms-heading"
            className="font-display text-[clamp(2.25rem,1rem+5vw,4.5rem)] font-black italic leading-[0.9] tracking-[-0.04em] text-white text-neon-heading"
          >
            every platform, one mix
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            &ldquo;Just log in&rdquo; doesn&apos;t work everywhere—several
            services don&apos;t expose public history APIs. Pick the platforms
            you use to see how{" "}
            <span className="font-bold italic text-white">open wrapped</span>{" "}
            combines Instant OAuth and Guided Import.
          </p>
        </div>

        <div className="flex flex-col items-start gap-2 md:items-end">
          <span className="text-xs font-medium text-zinc-400">
            {selectedPlatforms.length} selected for your recap
          </span>
          <button
            type="button"
            onClick={() => dialogRef.current?.showModal()}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold italic tracking-tight text-black shadow-[0_0_24px_rgba(153,230,255,0.45)] transition-transform hover:scale-[1.02] active:scale-[0.99]"
          >
            <span>Get my Wrapped</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Filter pills */}
      <div
        className="mb-8 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter platforms by tier or connection mode"
      >
        {FILTERS.map((item) => {
          const active = filter === item.key;
          return (
            <button
              key={item.key}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(item.key)}
              className={`min-h-10 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide transition-colors sm:text-sm ${
                active
                  ? "border-cyan-200/80 bg-white/15 text-white shadow-[0_0_18px_rgba(153,230,255,0.28)]"
                  : "border-white/15 bg-black/50 text-zinc-300 hover:border-white/35 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Neutral-branded platform grid (no trademarked logos per PRD Section 11) */}
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visiblePlatforms.map((platform) => {
          const selected = selectedIds.includes(platform.id);
          const isOAuth =
            platform.mode === "oauth" || platform.mode === "hybrid";
          const isImport =
            platform.mode === "import" || platform.mode === "hybrid";

          return (
            <li key={platform.id} className="flex">
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => togglePlatform(platform.id)}
                className={`neon-card group flex w-full flex-col justify-between rounded-2xl p-5 text-left transition-all ${
                  selected
                    ? "border-cyan-200/70 bg-white/[0.08] shadow-[0_0_32px_rgba(56,130,255,0.28)]"
                    : "hover:border-white/30 hover:bg-white/[0.04]"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-200/80">
                        {platform.tier === "tier1"
                          ? "Tier 1 · Launch"
                          : `Tier 2 · ${platform.region ?? "Fast Follow"}`}
                      </span>
                      <h3 className="mt-1 font-display text-xl font-black italic tracking-tight text-white">
                        {platform.name}
                      </h3>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`mt-1 flex size-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        selected
                          ? "border-cyan-200 bg-white text-black shadow-[0_0_12px_rgba(153,230,255,0.75)]"
                          : "border-white/25 bg-transparent text-transparent group-hover:border-white/50"
                      }`}
                    >
                      <Check className="size-3.5 stroke-[3]" />
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {platform.ingestion}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
                  {isOAuth && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400/10 px-2.5 py-1 text-xs font-medium text-cyan-100 ring-1 ring-cyan-300/25">
                      <KeyRound className="size-3" aria-hidden="true" />
                      OAuth
                    </span>
                  )}
                  {isImport && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/15 px-2.5 py-1 text-xs font-medium text-blue-100 ring-1 ring-blue-300/25">
                      <UploadCloud className="size-3" aria-hidden="true" />
                      Guided Import
                    </span>
                  )}
                  <span className="ml-auto text-xs text-zinc-400">
                    {platform.modeLabel}
                  </span>
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      <p className="mt-6 text-xs leading-relaxed text-zinc-400 sm:text-sm">
        <span className="font-semibold text-zinc-200">Tier 3 (later):</span>{" "}
        {TIER_3_LIST.join(" · ")}
      </p>

      {/* Native <dialog> for Get my Wrapped connection summary */}
      <dialog
        ref={dialogRef}
        aria-labelledby="connect-dialog-title"
        className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-cyan-200/30 bg-zinc-950/95 p-6 text-white shadow-[0_0_60px_rgba(38,115,255,0.35)] backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200/80">
              Your unified stack
            </p>
            <h3
              id="connect-dialog-title"
              className="mt-1 font-display text-2xl font-black italic tracking-tight text-white text-neon-sm"
            >
              ready for your wrapped
            </h3>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close dialog"
            className="flex size-9 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-zinc-300">
          {selectedPlatforms.length > 0
            ? `You selected ${selectedPlatforms.length} ${
                selectedPlatforms.length === 1 ? "platform" : "platforms"
              }. Next step: sign in and connect each source via OAuth or guided file upload.`
            : "Select at least one platform above to see the connection modes required for your unified Wrapped."}
        </p>

        {selectedPlatforms.length > 0 && (
          <ul className="mt-4 space-y-2.5">
            {selectedPlatforms.map((platform) => (
              <li
                key={platform.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-sm"
              >
                <span className="font-bold italic text-white">
                  {platform.name}
                </span>
                <span className="text-xs text-cyan-100/90">
                  {platform.modeLabel}
                </span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="min-h-10 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-zinc-200 hover:border-white/40 hover:text-white"
          >
            Adjust selection
          </button>
        </div>
      </dialog>
    </section>
  );
}
