const channel = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const luminance = (rgb: number[]) => {
  const [r, g, b] = rgb.map((v) => channel(v / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const PAPER = luminance([237, 231, 218]); // the darkest paper the text sits on (paper-200)

/** The kit colour darkened until it is readable as text on paper (WCAG AA, 4.5:1). */
export function accentText(hex: string) {
  let rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  while ((PAPER + 0.05) / (luminance(rgb) + 0.05) < 4.6) rgb = rgb.map((v) => Math.floor(v * 0.95));
  return `rgb(${rgb.join(" ")})`;
}

/** --accent for lines and symbols, --accent-text for words and solid buttons */
export const accentVars = (hex: string) => ({ "--accent": hex, "--accent-text": accentText(hex) }) as React.CSSProperties;
