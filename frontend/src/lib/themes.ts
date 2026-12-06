export interface PortfolioTheme {
  id: string;
  name: string;
  description: string;
  heroLeftBg: string;
  heroRightBg: string;
  heroSubtitleColor: string;
  socialTileBg: string;
  spotlightBg: string;
  radialBgFrom: string;
  radialBgTo: string;
  surfaceAltBg: string;
  darkSectionBg: string;
  darkSectionHeaderGrad: string;
  accentPrimary: string;
  swatches: [string, string, string];
}

export const PORTFOLIO_THEMES: Record<string, PortfolioTheme> = {
  monochrome: {
    id: "monochrome",
    name: "Classic White & Black",
    description: "Sharp editorial light grey, pure white, and jet black",
    heroLeftBg: "#D7D7D7",
    heroRightBg: "#000000",
    heroSubtitleColor: "#5E5E5E",
    socialTileBg: "#C8C8C8",
    spotlightBg: "#1D1D1D",
    radialBgFrom: "#F0F0F0",
    radialBgTo: "#D7D7D7",
    surfaceAltBg: "#EFEFEF",
    darkSectionBg: "#0B0B0B",
    darkSectionHeaderGrad: "linear-gradient(to bottom, #171717, #0B0B0B)",
    accentPrimary: "#000000",
    swatches: ["#FFFFFF", "#D7D7D7", "#000000"],
  },
  espresso: {
    id: "espresso",
    name: "Brown & Black (Espresso)",
    description: "Warm sandstone canvas paired with rich espresso brown & obsidian",
    heroLeftBg: "#E5DCD3",
    heroRightBg: "#140B07",
    heroSubtitleColor: "#6B4F3F",
    socialTileBg: "#D5C8BC",
    spotlightBg: "#2B1911",
    radialBgFrom: "#F3ECE5",
    radialBgTo: "#DFD3C7",
    surfaceAltBg: "#EAE1D8",
    darkSectionBg: "#120A07",
    darkSectionHeaderGrad: "linear-gradient(to bottom, #2A170F, #120A07)",
    accentPrimary: "#2B1911",
    swatches: ["#E5DCD3", "#4A2C1D", "#120A07"],
  },
  navy: {
    id: "navy",
    name: "Dark Blue & Black (Midnight)",
    description: "Crisp slate-ice left panel with deep midnight navy & black",
    heroLeftBg: "#DCE4EE",
    heroRightBg: "#071121",
    heroSubtitleColor: "#485C78",
    socialTileBg: "#C7D3E3",
    spotlightBg: "#0F223D",
    radialBgFrom: "#EEF3F9",
    radialBgTo: "#D5E0EC",
    surfaceAltBg: "#E4EBF3",
    darkSectionBg: "#060D1A",
    darkSectionHeaderGrad: "linear-gradient(to bottom, #102442, #060D1A)",
    accentPrimary: "#0F223D",
    swatches: ["#DCE4EE", "#142D52", "#060D1A"],
  },
  emerald: {
    id: "emerald",
    name: "Forest Green & Charcoal",
    description: "Soft sage mist paired with deep pine green & dark charcoal",
    heroLeftBg: "#DCE5DF",
    heroRightBg: "#08140F",
    heroSubtitleColor: "#425E4F",
    socialTileBg: "#C6D5CB",
    spotlightBg: "#112920",
    radialBgFrom: "#EDF3EF",
    radialBgTo: "#D3E0D8",
    surfaceAltBg: "#E3ECE6",
    darkSectionBg: "#07120D",
    darkSectionHeaderGrad: "linear-gradient(to bottom, #122E23, #07120D)",
    accentPrimary: "#112920",
    swatches: ["#DCE5DF", "#183B2E", "#07120D"],
  },
  burgundy: {
    id: "burgundy",
    name: "Burgundy & Noir",
    description: "Warm blush-ash canvas accented with deep burgundy wine & noir",
    heroLeftBg: "#E8DDDD",
    heroRightBg: "#16060B",
    heroSubtitleColor: "#6B434E",
    socialTileBg: "#D8C8C9",
    spotlightBg: "#36111B",
    radialBgFrom: "#F5EEEE",
    radialBgTo: "#E2D5D6",
    surfaceAltBg: "#ECE3E4",
    darkSectionBg: "#110508",
    darkSectionHeaderGrad: "linear-gradient(to bottom, #36111B, #110508)",
    accentPrimary: "#36111B",
    swatches: ["#E8DDDD", "#4E1928", "#110508"],
  },
};

export function getTheme(themeId?: string): PortfolioTheme {
  if (themeId && PORTFOLIO_THEMES[themeId]) {
    return PORTFOLIO_THEMES[themeId];
  }
  return PORTFOLIO_THEMES.monochrome;
}
