export const tokens = {
  color: {
    canvas: "#f6f5ff",
    surface: "#ffffff",
    surfaceSubtle: "#efebff",
    ink: "#0f0b1f",
    muted: "#625c78",
    border: "#ded8ee",
    accent: "#7c3aed",
    accentStrong: "#5b3df6",
    accentSoft: "#e9e3ff",
    accentOnDark: "#c4b5fd",
    onDarkMuted: "#c4bed6",
    onDarkSubtle: "#ada4c2",
    borderOnDark: "#352b4c",
  },
  radius: { control: "0.35rem", card: "0.75rem", pill: "0.35rem" },
  spacing: { section: "clamp(4rem, 8vw, 7rem)", gutter: "clamp(1.25rem, 4vw, 3rem)" },
} as const;
