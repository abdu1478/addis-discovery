/** The three brand tones. Components map a tone to ready-made Tailwind classes so colors stay consistent. */
export type Tone = "primary" | "secondary" | "accent";

interface ToneStyle {
  /** Soft tinted surface with dark text. */
  soft: string;
  /** Strong surface with accessible text. */
  solid: string;
  /** White circle behind an icon on a soft surface. */
  icon: string;
  /** Colored top border. */
  bar: string;
  /** Colored text for use on light backgrounds. */
  text: string;
}

export const toneStyles: Record<Tone, ToneStyle> = {
  primary: {
    soft: "bg-primary-100 text-primary-900",
    solid: "bg-primary-600 text-white",
    icon: "bg-white text-primary-700",
    bar: "border-primary-600",
    text: "text-primary-700",
  },
  secondary: {
    soft: "bg-secondary-100 text-secondary-900",
    solid: "bg-secondary-700 text-white",
    icon: "bg-white text-secondary-700",
    bar: "border-secondary-600",
    text: "text-secondary-700",
  },
  accent: {
    soft: "bg-accent-100 text-accent-900",
    solid: "bg-accent-400 text-ink-900",
    icon: "bg-white text-accent-700",
    bar: "border-accent-500",
    text: "text-accent-700",
  },
};
