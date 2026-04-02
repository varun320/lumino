// Generated SVG candle product images as data URIs
// Each has unique shape, color accent, and mood

type CandleVariant = {
  jar: string;
  jarHighlight: string;
  wax: string;
  waxTop: string;
  flame1: string;
  flame2: string;
  bg: string;
  bgAccent: string;
  label: string;
};

const variants: Record<string, CandleVariant> = {
  woody: {
    jar: "#D4C9B8",
    jarHighlight: "#E8DED1",
    wax: "#8B7355",
    waxTop: "#9E855E",
    flame1: "#E8A44A",
    flame2: "#FFD699",
    bg: "#2C2420",
    bgAccent: "#3E332B",
    label: "#C4784A",
  },
  floral: {
    jar: "#E8DED1",
    jarHighlight: "#F5EDE0",
    wax: "#C9A0A0",
    waxTop: "#D4ACAC",
    flame1: "#E8A44A",
    flame2: "#FFF0CC",
    bg: "#2A2228",
    bgAccent: "#3A2E36",
    label: "#B8956A",
  },
  citrus: {
    jar: "#F0E8DA",
    jarHighlight: "#FAF7F2",
    wax: "#D4A44A",
    waxTop: "#E0B45A",
    flame1: "#FFD699",
    flame2: "#FFFFFF",
    bg: "#28261E",
    bgAccent: "#38342A",
    label: "#C4784A",
  },
  herbal: {
    jar: "#D8D0C0",
    jarHighlight: "#E8E0D0",
    wax: "#7A8B6A",
    waxTop: "#8A9B7A",
    flame1: "#E8A44A",
    flame2: "#FFE8B8",
    bg: "#222820",
    bgAccent: "#303828",
    label: "#8C7E6E",
  },
};

function makeCandleSvg(v: CandleVariant, seed: number): string {
  // Vary jar shape based on seed
  const jarWidth = 70 + (seed % 3) * 8;
  const jarHeight = 90 + (seed % 4) * 10;
  const jarX = (200 - jarWidth) / 2;
  const jarY = 280 - jarHeight;
  const jarRx = 4 + (seed % 3) * 2;
  const waxLevel = jarY + 8 + (seed % 3) * 5;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 320" width="800" height="1000">
  <defs>
    <radialGradient id="bg${seed}" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="${v.bgAccent}"/>
      <stop offset="100%" stop-color="${v.bg}"/>
    </radialGradient>
    <radialGradient id="glow${seed}" cx="50%" cy="30%" r="35%">
      <stop offset="0%" stop-color="${v.flame1}" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="${v.flame1}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="jar${seed}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${v.jarHighlight}"/>
      <stop offset="50%" stop-color="${v.jar}"/>
      <stop offset="100%" stop-color="${v.jar}" stop-opacity="0.9"/>
    </linearGradient>
    <radialGradient id="flame${seed}" cx="50%" cy="70%" r="50%">
      <stop offset="0%" stop-color="${v.flame2}"/>
      <stop offset="40%" stop-color="${v.flame1}"/>
      <stop offset="100%" stop-color="${v.flame1}" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- Background -->
  <rect width="200" height="320" fill="url(#bg${seed})" rx="12"/>

  <!-- Ambient glow -->
  <ellipse cx="100" cy="${waxLevel - 30}" rx="80" ry="60" fill="url(#glow${seed})"/>

  <!-- Jar body -->
  <rect x="${jarX}" y="${jarY}" width="${jarWidth}" height="${jarHeight}" rx="${jarRx}" fill="url(#jar${seed})" stroke="${v.jar}" stroke-width="0.5"/>

  <!-- Jar highlight -->
  <rect x="${jarX + 6}" y="${jarY + 4}" width="14" height="${jarHeight - 12}" rx="3" fill="white" opacity="0.12"/>

  <!-- Wax fill -->
  <rect x="${jarX + 2}" y="${waxLevel}" width="${jarWidth - 4}" height="${jarY + jarHeight - waxLevel - 3}" rx="2" fill="${v.wax}"/>

  <!-- Wax surface -->
  <ellipse cx="100" cy="${waxLevel}" rx="${(jarWidth - 4) / 2}" ry="4" fill="${v.waxTop}"/>

  <!-- Wick -->
  <line x1="100" y1="${waxLevel - 2}" x2="100" y2="${waxLevel - 16}" stroke="#3E2F23" stroke-width="1.2" stroke-linecap="round"/>

  <!-- Flame outer -->
  <ellipse cx="100" cy="${waxLevel - 28}" rx="7" ry="14" fill="url(#flame${seed})"/>

  <!-- Flame inner -->
  <ellipse cx="100" cy="${waxLevel - 30}" rx="4" ry="9" fill="${v.flame2}" opacity="0.7"/>

  <!-- Flame core -->
  <ellipse cx="100" cy="${waxLevel - 30}" rx="2" ry="6" fill="white" opacity="0.5"/>

  <!-- Label strip -->
  <rect x="${jarX + 10}" y="${jarY + jarHeight * 0.45}" width="${jarWidth - 20}" height="18" rx="2" fill="${v.label}" opacity="0.15"/>
  <text x="100" y="${jarY + jarHeight * 0.45 + 13}" text-anchor="middle" fill="${v.label}" font-size="6" font-family="serif" letter-spacing="0.2em" opacity="0.6">LUMINO</text>

  <!-- Subtle reflection on surface -->
  <ellipse cx="100" cy="${jarY + jarHeight + 5}" rx="${jarWidth / 2 - 5}" ry="3" fill="${v.jar}" opacity="0.08"/>
</svg>`;
}

function svgToDataUri(svg: string): string {
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

// Generate unique candle images per product
export const candleImages = {
  "ember-and-oak": svgToDataUri(makeCandleSvg(variants.woody, 1)),
  "cedar-hollow": svgToDataUri(makeCandleSvg(variants.woody, 4)),
  "midnight-pine": svgToDataUri(makeCandleSvg(variants.woody, 7)),
  "wild-jasmine": svgToDataUri(makeCandleSvg(variants.floral, 2)),
  "peony-garden": svgToDataUri(makeCandleSvg(variants.floral, 5)),
  "bergamot-sun": svgToDataUri(makeCandleSvg(variants.citrus, 3)),
  "lemon-verbena": svgToDataUri(makeCandleSvg(variants.citrus, 6)),
  "sage-and-rosemary": svgToDataUri(makeCandleSvg(variants.herbal, 8)),
  "lavender-fields": svgToDataUri(makeCandleSvg(variants.herbal, 0)),
  "eucalyptus-mist": svgToDataUri(makeCandleSvg(variants.herbal, 9)),
} as Record<string, string>;

// Brand story images — warm toned lifestyle
export const brandImages = {
  hero: svgToDataUri(makeCandleSvg(variants.woody, 11)),
  story1: svgToDataUri(makeCandleSvg(variants.floral, 12)),
  story2: svgToDataUri(makeCandleSvg(variants.citrus, 13)),
  story3: svgToDataUri(makeCandleSvg(variants.herbal, 14)),
  craft: svgToDataUri(makeCandleSvg(variants.woody, 15)),
  about: svgToDataUri(makeCandleSvg(variants.woody, 16)),
};
