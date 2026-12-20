export type Rarity = "covert" | "classified" | "restricted" | "milspec";
export type RarityFilter = "All" | Rarity;
export type SortMode = "featured" | "price-asc" | "price-desc" | "name";

export interface Skin {
  id: number;
  name: string;
  weapon: string;
  game: string;
  rarity: Rarity;
  wear: string;
  meta: string;
  price: number;
  icon: string;
  c1: string;
  c2: string;
}

export const ALL_GAMES = "All Games";

export const GAMES = [
  ALL_GAMES,
  "CS2",
  "Valorant",
  "Roblox",
  "FIFA / EA FC",
  "Call of Duty",
  "Fortnite",
  "Apex Legends",
  "Rocket League",
];

export const RARITIES: { id: RarityFilter; label: string }[] = [
  { id: "All", label: "All Rarities" },
  { id: "covert", label: "Covert / Mythic" },
  { id: "classified", label: "Classified / Legendary" },
  { id: "restricted", label: "Restricted / Epic" },
  { id: "milspec", label: "Mil-Spec / Rare" },
];

// New customers start with nothing and top up before buying.
export const STARTING_BALANCE = 0;

export const SKINS: Skin[] = [
  // CS2
  { id: 1, name: "Neon Phantom", weapon: "AK-47", game: "CS2", rarity: "covert", wear: "Factory New", meta: "Float: 0.0142", price: 349.0, icon: "rifle", c1: "#f43f5e", c2: "#fb923c" },
  { id: 3, name: "Hyperion Drift", weapon: "Karambit", game: "CS2", rarity: "classified", wear: "Minimal Wear", meta: "Float: 0.0841", price: 620.0, icon: "blade", c1: "#f59e0b", c2: "#eab308" },
  { id: 7, name: "Astral AWP", weapon: "AWP", game: "CS2", rarity: "covert", wear: "Field-Tested", meta: "Float: 0.2145", price: 290.0, icon: "sniper", c1: "#ec4899", c2: "#8b5cf6" },
  // Valorant
  { id: 2, name: "Elderflame Vandal", weapon: "Vandal", game: "Valorant", rarity: "covert", wear: "Factory New", meta: "Float: 0.0089", price: 185.0, icon: "rifle", c1: "#ef4444", c2: "#f59e0b" },
  { id: 4, name: "Void Reaver", weapon: "Operator", game: "Valorant", rarity: "classified", wear: "Factory New", meta: "Float: 0.0215", price: 129.5, icon: "sniper", c1: "#8b5cf6", c2: "#ec4899" },
  { id: 8, name: "Prime Ghost", weapon: "Ghost Pistol", game: "Valorant", rarity: "restricted", wear: "Minimal Wear", meta: "Float: 0.0954", price: 39.0, icon: "pistol", c1: "#a855f7", c2: "#3b82f6" },
  // Roblox
  { id: 13, name: "Dominus Empyreus", weapon: "Accessory Crown", game: "Roblox", rarity: "covert", wear: "Limited Edition", meta: "Serial #0412", price: 890.0, icon: "crown", c1: "#f59e0b", c2: "#fef08a" },
  { id: 14, name: "Valkyrie Helm", weapon: "Headgear", game: "Roblox", rarity: "classified", wear: "Limited Edition", meta: "Serial #1842", price: 420.0, icon: "helm", c1: "#a855f7", c2: "#38bdf8" },
  { id: 15, name: "Korblox Deathspeaker", weapon: "Avatar Bundle", game: "Roblox", rarity: "restricted", wear: "Bundle", meta: "6 Pieces", price: 175.0, icon: "skull", c1: "#3b82f6", c2: "#1e1b4b" },
  { id: 16, name: "Headless Horseman Bundle", weapon: "Seasonal Bundle", game: "Roblox", rarity: "covert", wear: "Limited Edition", meta: "Halloween Ed.", price: 310.0, icon: "armor", c1: "#f97316", c2: "#7c2d12" },
  // FIFA / EA FC
  { id: 17, name: "Icon TOTY Striker Kit", weapon: "Team Jersey", game: "FIFA / EA FC", rarity: "covert", wear: "TOTY Edition", meta: "Home + Away", price: 64.0, icon: "jersey", c1: "#2563eb", c2: "#facc15" },
  { id: 18, name: "Champions Gold Retro Jersey", weapon: "Classic Kit", game: "FIFA / EA FC", rarity: "classified", wear: "Classic Icon", meta: "98/99 Legacy", price: 48.0, icon: "jersey", c1: "#f59e0b", c2: "#1f2937" },
  { id: 19, name: "Ultimate Team Stadium Theme", weapon: "Stadium Pack", game: "FIFA / EA FC", rarity: "restricted", wear: "Bundle", meta: "Tifo + Pyro", price: 35.0, icon: "stadium", c1: "#10b981", c2: "#06b6d4" },
  { id: 20, name: "Neon Pitch Boot Pack", weapon: "Cleats Pack", game: "FIFA / EA FC", rarity: "milspec", wear: "TOTY Edition", meta: "4 Pairs", price: 22.0, icon: "boot", c1: "#22d3ee", c2: "#a855f7" },
  // Call of Duty
  { id: 21, name: 'Ghost "Nightwar" Operator', weapon: "Operator Skin", game: "Call of Duty", rarity: "covert", wear: "Bundle", meta: "Tracer + Finisher", price: 79.0, icon: "skull", c1: "#64748b", c2: "#0f172a" },
  { id: 22, name: "Orion Camo Blueprint", weapon: "Weapon Camo", game: "Call of Duty", rarity: "classified", wear: "Blueprint", meta: "Mastery Unlock", price: 115.0, icon: "rifle", c1: "#8b5cf6", c2: "#06b6d4" },
  { id: 23, name: "Cybernetic M4 Tracer Pack", weapon: "M4 Blueprint", game: "Call of Duty", rarity: "restricted", wear: "Blueprint", meta: "Cyan Tracers", price: 58.0, icon: "rifle", c1: "#06b6d4", c2: "#3b82f6" },
  { id: 24, name: "Tactical Skull Bundle", weapon: "Gear Pack", game: "Call of Duty", rarity: "milspec", wear: "Bundle", meta: "Skin + Emblem", price: 32.0, icon: "shield", c1: "#ef4444", c2: "#334155" },
  // Fortnite
  { id: 25, name: "Renegade Raider", weapon: "Outfit", game: "Fortnite", rarity: "covert", wear: "Limited Edition", meta: "Season 1 OG", price: 245.0, icon: "helm", c1: "#f97316", c2: "#dc2626" },
  { id: 26, name: "Galaxy Scout Outfit", weapon: "Outfit", game: "Fortnite", rarity: "classified", wear: "Bundle", meta: "Reactive Style", price: 110.0, icon: "armor", c1: "#6366f1", c2: "#ec4899" },
  { id: 27, name: "Black Knight Shield", weapon: "Back Bling", game: "Fortnite", rarity: "covert", wear: "Classic Icon", meta: "Season 2 OG", price: 165.0, icon: "shield", c1: "#dc2626", c2: "#111827" },
  { id: 5, name: "Drift Overdrive Skin", weapon: "Outfit", game: "Fortnite", rarity: "restricted", wear: "Bundle", meta: "5 Stages", price: 42.0, icon: "armor", c1: "#06b6d4", c2: "#8b5cf6" },
  // Apex Legends & Rocket League
  { id: 28, name: "Wraith Kunai Heirloom", weapon: "Melee Heirloom", game: "Apex Legends", rarity: "covert", wear: "Limited Edition", meta: "Mythic Set", price: 275.0, icon: "blade", c1: "#a855f7", c2: "#38bdf8" },
  { id: 29, name: "Titanium White Octane", weapon: "Battle Car", game: "Rocket League", rarity: "covert", wear: "Classic Icon", meta: "TW Certified", price: 195.0, icon: "car", c1: "#e2e8f0", c2: "#38bdf8" },
];

export function formatMoney(n: number): string {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export interface Filters {
  game: string;
  rarity: RarityFilter;
  search: string;
  sort: SortMode;
}

export function filterSkins(skins: Skin[], f: Filters): Skin[] {
  const query = f.search.trim().toLowerCase();
  const list = skins.filter((s) => {
    if (f.game !== ALL_GAMES && s.game !== f.game) return false;
    if (f.rarity !== "All" && s.rarity !== f.rarity) return false;
    if (
      query &&
      !s.name.toLowerCase().includes(query) &&
      !s.weapon.toLowerCase().includes(query) &&
      !s.game.toLowerCase().includes(query)
    )
      return false;
    return true;
  });
  if (f.sort === "price-asc") list.sort((a, b) => a.price - b.price);
  if (f.sort === "price-desc") list.sort((a, b) => b.price - a.price);
  if (f.sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

export function cartTotal(cart: Skin[]): number {
  return cart.reduce((sum, item) => sum + item.price, 0);
}

export type CheckoutResult =
  | { ok: true; balance: number; inventory: Skin[] }
  | { ok: false; reason: "empty" | "signed-out" | "insufficient" };

// Anyone can browse, but buying needs a signed-in visitor and a balance that covers the whole cart.
export function checkout(
  balance: number,
  cart: Skin[],
  inventory: Skin[],
  signedIn: boolean,
): CheckoutResult {
  if (cart.length === 0) return { ok: false, reason: "empty" };
  if (!signedIn) return { ok: false, reason: "signed-out" };
  const total = cartTotal(cart);
  if (balance < total) return { ok: false, reason: "insufficient" };
  return { ok: true, balance: balance - total, inventory: [...cart, ...inventory] };
}
