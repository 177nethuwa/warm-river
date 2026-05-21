export type AssetKey =
  | "100"
  | "avatar"
  | "barcode"
  | "blackStar"
  | "brokenHeart"
  | "car"
  | "cart"
  | "claudeCode"
  | "close"
  | "coffeeDev"
  | "contactMe"
  | "crown"
  | "darkPurpleStar"
  | "dyno"
  | "fish"
  | "ghost"
  | "github"
  | "globe"
  | "heart"
  | "lightPurpleStar"
  | "mail"
  | "maximize"
  | "minimize"
  | "pin"
  | "cardVariation"
  | "pinkArrow"
  | "pinkDash"
  | "purpleDash"
  | "redStar"
  | "scotchTape"
  | "skull"
  | "smiley"
  | "summonCv"
  | "dmMe"
  | "discord"
  | "telegram"
  | "viewQuests"
  | "xodoLogo"
  | "yellowStar";

const assetFiles: Record<AssetKey, string> = {
  "100": "_100@2x.webp",
  avatar: "avatar@2x.webp",
  barcode: "barcode@2x.webp",
  blackStar: "black_star@2x.webp",
  brokenHeart: "broken_heart@2x.webp",
  car: "car@2x.webp",
  cart: "cart@2x.webp",
  claudeCode: "claude_code@2x.webp",
  close: "close@2x.webp",
  coffeeDev: "cofee_dev@2x.webp",
  contactMe: "contact_me@2x.webp",
  crown: "crown@2x.webp",
  darkPurpleStar: "dark_purple_star@2x.webp",
  dyno: "dyno@2x.webp",
  fish: "fish@2x.webp",
  ghost: "ghost@2x.webp",
  github: "github@2x.webp",
  globe: "globe@2x.webp",
  heart: "heart@2x.webp",
  lightPurpleStar: "light_purple_star@2x.webp",
  mail: "mail@2x.webp",
  maximize: "maximize@2x.webp",
  minimize: "minimize@2x.webp",
  pin: "pin@2x.webp",
  cardVariation: "card_variation@2x-1.webp",
  pinkArrow: "pink_arrow@2x.webp",
  pinkDash: "pink_dash@2x.webp",
  purpleDash: "purple_dash@2x.webp",
  redStar: "red_star@2x.webp",
  scotchTape: "scotch_tape@2x.webp",
  skull: "skull@2x.webp",
  smiley: "smiley@2x.webp",
  summonCv: "summon_cv@2x.webp",
  dmMe: "dm_me@2x.webp",
  discord: "discord@2x.webp",
  telegram: "telegram@2x.webp",
  viewQuests: "view_quests@2x.webp",
  xodoLogo: "xodo_logo@2x.webp",
  yellowStar: "yellow_star@2x.webp",
};

export const assets = Object.fromEntries(
  Object.entries(assetFiles).map(([key, filename]) => [key, `/assets/${filename}`]),
) as Record<AssetKey, string>;

export const assetAudit = {
  found: assetFiles,
  selected: assets,
};
