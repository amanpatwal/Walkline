/**
 * Centralized Asset Mapping for Walkline Footwear
 * 
 * Source of truth for all public assets (logos, hero, products, collections, campaigns, lifestyle, etc.)
 * Warm brown / cream editorial visual system.
 */

export const assets = {
  logo: {
    // Official Walkline brand logo, preserved with a transparent background.
    primary: "/assets/logo/CompanyLogo-transparent.png",
    symbol: "/assets/logo/CompanyLogo.jpeg",
    width: 1600,
    height: 442,
    aspectRatio: "1600 / 442",
    // Retail partner logos (official supplied brand assets, trimmed of excess canvas padding)
    dmart: "/assets/logo/dmart-clean.png",
    zudio: "/assets/logo/zudio-clean.png",
    flipkart: "/assets/logo/flipkart-clean.png",
    amazon: "/assets/logo/amazon-clean.png",
    myntra: "/assets/logo/myntra-clean.png",
  },

  partners: {
    dmart: "/assets/logo/dmart-clean.png",
    zudio: "/assets/logo/zudio-clean.png",
    flipkart: "/assets/logo/flipkart-clean.png",
    amazon: "/assets/logo/amazon-clean.png",
    myntra: "/assets/logo/myntra-clean.png",
  },

  hero: {
    welcome: "/assets/hero/Walkline-Welcome.jpg",
    founder: "/assets/hero/Pawan-Sir.jpg",
    confidence: "/assets/hero/step-into-confidence.jpg",
    soldOut: "/assets/hero/sold-out-banner.jpg",
    midnight: "/assets/hero/midnight.jpg",
    // Hero carousel — four new lifestyle banner slides
    xLowsWings: "/assets/lifestyle/1 (1) (1).jpg",
    moveDifferent: "/assets/lifestyle/2 (3).jpg",
    winterDays: "/assets/lifestyle/1 (3).jpg",
    bounceSole: "/assets/lifestyle/2 (4).jpg",
    primary: "/assets/lifestyle/1 (1) (1).jpg",
    background: "/assets/hero/hero-bg.svg",
  },

  campaigns: {
    soldOutBanner: "/assets/hero/sold-out-banner.jpg",
    weekend: "/assets/campaigns/weekend-mode.jpg",
    comfortMoves: "/assets/campaigns/everyday-comfort-moves.png",
    comfortGo: "/assets/campaigns/comfort-on-the-go.png",
    moveDifferent: "/assets/campaigns/move-different.png",
    sporty: "/assets/campaigns/sporty-looks-better.png",
    // Move Different lifestyle editorial campaign banner (lifestyle/2 (5).jpg)
    freshRotation: "/assets/lifestyle/2 (5).jpg",
    // Step Into Confidence lifestyle editorial banner (step-into-confidence.jpg)
    summer: "/assets/hero/step-into-confidence.jpg",
    confidence: "/assets/hero/step-into-confidence.jpg",
    comfyBanner: "/assets/lifestyle/Banner-Comfy (1).jpg",
    visionBanner: "/assets/lifestyle/10-Millions-Pairs.jpg",
    bounceSole: "/assets/campaigns/bounce-sole-slippers.jpg",
    rainyDays: "/assets/campaigns/rainy-days.jpg",
    midnight: "/assets/hero/midnight.jpg",
    lifestyle: "/assets/campaigns/weekend-mode.jpg",
    streetEdition: "/assets/campaigns/move-different.png",
  },

  products: {
    vertex: "/assets/lifestyle/1.jpg",
    concept: "/assets/lifestyle/2%20copy.jpg",
    vrx: "/assets/lifestyle/3%20copy.jpg",
    frooti: "/assets/lifestyle/4%20copy.jpg",
    barbie: "/assets/lifestyle/5.jpg",
    noir: "/assets/lifestyle/6.jpg",
  },

  // Homepage Featured Carousel — 4 lifestyle showcase images
  carousel: [
    "/assets/lifestyle/1 (5).jpg",
    "/assets/lifestyle/2 (6).jpg",
    "/assets/lifestyle/3 (1).jpg",
    "/assets/lifestyle/4 (1).jpg",
  ],

  lifestyleProducts: {
    sideProfile: "/assets/lifestyle/1.jpg",
    angleView: "/assets/lifestyle/2%20copy.jpg",
    topView: "/assets/lifestyle/3%20copy.jpg",
    soleView: "/assets/lifestyle/4%20copy.jpg",
    detailView: "/assets/lifestyle/5.jpg",
    modelOnFoot: "/assets/lifestyle/6.jpg",
  },

  collections: {
    mensSandals: "/assets/campaigns/weekend-mode.jpg",
    womensSneakers: "/assets/campaigns/move-different.png",
    kidsFootwear: "/assets/collections/collection-kids.svg",
    fashionSandals: "/assets/campaigns/rainy-days.jpg",
  },

  lifestyle: {
    aboutAboveAndBeyond: "/assets/lifestyle/above-and-beyond (1).jpg",
    community01: "/assets/campaigns/sporty-looks-better.png",
    community02: "/assets/campaigns/fresh-in-rotation.jpg",
    community03: "/assets/campaigns/summer-lifestyle.jpg",
  },

  story: {
    heritage: "/assets/story/brand-heritage.svg",
  },

  manufacturing: {
    factoryScale: "/assets/manufacturing/factory-scale.svg",
    craft: "/assets/manufacturing/craft.svg",
    materials: "/assets/manufacturing/materials.svg",
  },
};
