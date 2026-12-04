export type PlatformSource =
  | "spotify"
  | "youtube_music"
  | "apple_music"
  | "amazon_music"
  | "lastfm"
  | "listenbrainz";

export const PLATFORM_LABELS: Record<PlatformSource, string> = {
  spotify: "Spotify",
  youtube_music: "YouTube Music",
  apple_music: "Apple Music",
  amazon_music: "Amazon Music",
  lastfm: "Last.fm",
  listenbrainz: "ListenBrainz",
};

/**
 * Unified listening record produced by every platform parser (PRD Section 6).
 */
export interface ListenEvent {
  id: string;
  source: PlatformSource;
  /** ISO 8601 UTC timestamp when the track was played. */
  playedAt: string;
  /** Duration listened in milliseconds. */
  msPlayed: number;
  /** True when the platform export does not include exact playback duration (e.g. Google Takeout). */
  isEstimatedDuration: boolean;
  trackTitle: string;
  artistName: string;
  albumName?: string;
  cleanTitle: string;
  cleanArtist: string;
  /** Canonical lowercase "artist::title" key used for cross-platform matching and deduplication. */
  normalizedKey: string;
  /** International Standard Recording Code when provided by the source. */
  isrc?: string;
  /** MusicBrainz Recording ID when enriched. */
  mbid?: string;
  genres?: string[];
}

export interface ParseResult {
  source: PlatformSource;
  fileName: string;
  totalRawRows: number;
  /** Rows excluded because they were non-music, podcasts, or ultra-short skips. */
  skippedRows: number;
  events: ListenEvent[];
  warnings: string[];
}

export interface TrackSummary {
  title: string;
  artist: string;
  plays: number;
  minutes: number;
  sources: PlatformSource[];
}

export interface PlatformBreakdown {
  source: PlatformSource;
  label: string;
  plays: number;
  minutes: number;
  percentage: number;
}

export interface GenreBreakdown {
  name: string;
  plays: number;
  percentage: number;
}

/**
 * Aggregated metrics powering all 10 PRD Wrapped story slides (Section 7).
 */
export interface WrappedStats {
  yearLabel: string;
  totalPlays: number;
  totalMinutes: number;
  totalDays: number;
  uniqueTracks: number;
  uniqueArtists: number;
  /** Number of overlapping plays merged across connected platforms (e.g. Spotify + Last.fm). */
  duplicatesMerged: number;
  topArtist: {
    name: string;
    plays: number;
    minutes: number;
    firstListenAt: string;
    firstSource: PlatformSource;
  } | null;
  topTracks: TrackSummary[];
  topGenres: GenreBreakdown[];
  platformSplit: PlatformBreakdown[];
  peakHour: {
    hour: number;
    label: string;
    plays: number;
  } | null;
  busiestDay: {
    date: string;
    plays: number;
    minutes: number;
  } | null;
  longestStreakDays: number;
  newArtistsDiscovered: number;
  personality: {
    title: string;
    summary: string;
    peakQuarter: string;
  };
}
