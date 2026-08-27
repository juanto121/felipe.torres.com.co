export type Tile = {
  /** Visible label. */
  label: string;
  /** Outbound destination. Omit for a not-yet-wired placeholder tile. */
  href?: string;
  /** Centred icon/logo asset (in /public). */
  glyph?: string;
  /** Full-bleed background image asset (in /public). */
  image?: string;
  /** Decorative text pattern rendered faintly behind the label. */
  pattern?: string;
  /** Render the label large and centred (mockup's word tiles). */
  headline?: boolean;
  /** Place the label in the top-left corner instead of centred. */
  labelTopLeft?: boolean;
  /** Show the text label even when the tile has a glyph (default: glyph-only). */
  showLabel?: boolean;
  /** Accent colour used only by the colour-variant toggle; ignored by default. */
  accent?: string;
};

export const tiles: Tile[] = [
  { label: "Software Engineering", image: "/tiles/binary.png", accent: "#1df260"},
  { label: "Music", image: "/tiles/musicback.png", accent: "#1da6f2" },
  { label: "Writing", image: "/tiles/writing.png", accent: "#ff6b6b" },
  { label: "Misc", href: "#", labelTopLeft: true },

  { label: "GitHub", href: "https://github.com/juanto121", glyph: "/tiles/github.svg" },
  { label: "ALFONSINA", href: "#", image: "/tiles/alfonsina.png", headline: true },
  { label: "Blog", href: "#", headline: true },
  {
    label: "codeinplace",
    href: "https://codeinplace.stanford.edu/",
    glyph: "/tiles/stanford.png",
    showLabel: true,
  },

  { label: "CV", href: "#", headline: true, accent: "#0a2a43" },
  { label: "CLASSIC", href: "#", headline: true, accent: "#1da6f2" },
  { label: "Goodreads", href: "https://www.goodreads.com/", glyph: "/tiles/goodreads.png", accent: "#e9e3d0" },
  { label: "Strava", href: "https://www.strava.com/", glyph: "/tiles/strava.png", accent: "#fc4c02" },

  { label: "", href: "#", glyph:"/tiles/rcia.png", headline: true },
  { label: "Spotify", href: "https://open.spotify.com/", glyph: "/tiles/spotify.png", accent: "#1db954" },
  { label: "X", href: "https://x.com/", glyph: "/tiles/x.png" },
  { label: "Aerial silks", href: "#", image: "/tiles/aerialsilk.png", headline: true },
];
