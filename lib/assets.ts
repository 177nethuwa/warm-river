export type AssetKey =
  | "100"
  | "avatar"
  | "barcode"
  | "blackStar"
  | "brokenHeart"
  | "car"
  | "cart"
  | "claudeCode"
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
  | "yellowStar";

const normalAssets: Record<AssetKey, string> = {
  "100": "_100.png",
  avatar: "avatar.png",
  barcode: "barcode.png",
  blackStar: "black_star.png",
  brokenHeart: "broken_heart.png",
  car: "car.png",
  cart: "cart.png",
  claudeCode: "claude_code.png",
  coffeeDev: "cofee_dev.png",
  contactMe: "contact_me.png",
  crown: "crown.png",
  darkPurpleStar: "dark_purple_star.png",
  dyno: "dyno.png",
  fish: "fish.png",
  ghost: "ghost.png",
  github: "github.png",
  globe: "globe.png",
  heart: "heart.png",
  lightPurpleStar: "light_purple_star.png",
  mail: "mail.png",
  pin: "pin.png",
  cardVariation: "card_variation.png",
  pinkArrow: "pink_arrow.png",
  pinkDash: "pink_dash.png",
  purpleDash: "purple_dash.png",
  redStar: "red_star.png",
  scotchTape: "scotch_tape.png",
  skull: "skull.png",
  smiley: "smiley.png",
  summonCv: "summon_cv.png",
  dmMe: "dm_me.png",
  discord: "discord.png",
  telegram: "telegram.png",
  viewQuests: "view_quests.png",
  yellowStar: "yellow_star.png",
};

const selectedOverrides: Partial<Record<AssetKey, string>> = {
  cardVariation: "card_variation@2x-1.png",
};

const available2x = new Set<AssetKey>(Object.keys(normalAssets) as AssetKey[]);

export const assets = Object.fromEntries(
  Object.entries(normalAssets).map(([key, filename]) => {
    const assetKey = key as AssetKey;
    const selected = selectedOverrides[assetKey] ?? (available2x.has(assetKey)
      ? filename.replace(".png", "@2x.png")
      : filename);

    return [assetKey, `/assets/${selected}`];
  }),
) as Record<AssetKey, string>;

export const assetAudit = {
  found: normalAssets,
  selected: assets,
};
