/**
 * Brand values needed outside of CSS (Open Graph image, web manifest, browser theme color).
 * The source of truth for colors is src/app/globals.css. Keep these values in sync with it.
 */
export const brand = {
  themeColor: "#6538DD",
  backgroundColor: "#FAF9FF",
  colors: {
    primary600: "#6538DD",
    primary700: "#5429B9",
    secondary500: "#14AE8B",
    accent400: "#FFB020",
    ink900: "#1A1433",
    ink950: "#110C26",
  },
} as const;
