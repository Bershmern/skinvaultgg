import { useQueryClient } from "@tanstack/react-query";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";

import { generateSkinSVG } from "@/components/skinvault/skin-art";
import { supabase } from "@/integrations/supabase/client";
import { useAuthUser } from "@/lib/auth-context";
import {
  ALL_GAMES,
  GAMES,
  RARITIES,
  SKINS,
  STARTING_BALANCE,
  cartTotal,
  checkout,
  filterSkins,
  formatMoney,
  type Rarity,
  type RarityFilter,
  type Skin,
  type SortMode,
} from "@/lib/marketplace";

const TITLE = "SkinVault — Game Skin Marketplace";
const DESCRIPTION =
  "Trade and collect rare game skins with verified details and instant checkout across CS2, Valorant, Roblox, EA FC, Call of Duty, Fortnite, Apex Legends and Rocket League.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const RARITY_STYLES: Record<Rarity, { badge: string; bar: string; label: string }> = {
  covert: {
    badge: "bg-rose-500/15 text-rose-500 dark:text-rose-400 border-rose-500/30",
    bar: "from-rose-500 to-orange-400",
    label: "Covert",
  },
  classified: {
    badge: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
    bar: "from-amber-400 to-yellow-300",
    label: "Classified",
  },
  restricted: {
    badge: "bg-violet-500/15 text-violet-600 dark:text-violet-400 border-violet-500/30",
    bar: "from-violet-500 to-fuchsia-400",
    label: "Restricted",
  },
  milspec: {
    badge: "bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30",
    bar: "from-sky-500 to-cyan-400",
    label: "Mil-Spec",
  },
};

const WEAR_COLORS: Record<string, string> = {
  "Factory New": "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10",
  "Minimal Wear": "text-cyan-600 dark:text-cyan-400 bg-cyan-500/10",
  "Field-Tested": "text-amber-600 dark:text-amber-400 bg-amber-500/10",
  "Limited Edition": "text-rose-600 dark:text-rose-400 bg-rose-500/10",
  Bundle: "text-violet-600 dark:text-violet-400 bg-violet-500/10",
  Blueprint: "text-sky-600 dark:text-sky-400 bg-sky-500/10",
  "TOTY Edition": "text-amber-600 dark:text-amber-400 bg-amber-500/10",
  "Classic Icon": "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10",
};

const DROPS: { emoji: string; who: string; verb: string; item: string; price: string }[] = [
  { emoji: "👑", who: "BloxKing", verb: "snagged", item: "Dominus Empyreus", price: "$890.00" },
  { emoji: "⚽", who: "PitchPro", verb: "claimed", item: "Icon TOTY Striker Kit", price: "$64.00" },
  { emoji: "💀", who: "GhostOps", verb: "unlocked", item: 'Ghost "Nightwar" Operator', price: "$79.00" },
  { emoji: "🔥", who: "KaiX", verb: "unboxed", item: "Neon Phantom (AK-47)", price: "$349.00" },
  { emoji: "🚗", who: "BoostGod", verb: "traded", item: "Titanium White Octane", price: "$195.00" },
  { emoji: "🛡️", who: "OG_Drop", verb: "bought", item: "Renegade Raider", price: "$245.00" },
];

const CART_KEY = "skinvault-cart";

const DEPOSIT_ADDRESS = "0xA24f29674747F53d7cDa7eC7Dcb654fe1E5d0D67";

const NAV_BTN =
  "bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl transition cursor-pointer";

function Index() {
  const [balance, setBalance] = useState(STARTING_BALANCE);
  const [game, setGame] = useState(ALL_GAMES);
  const [rarity, setRarity] = useState<RarityFilter>("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortMode>("featured");
  const [cart, setCart] = useState<Skin[]>([]);
  const [inventory, setInventory] = useState<Skin[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [topupOpen, setTopupOpen] = useState(false);
  const [inventoryOpen, setInventoryOpen] = useState(false);
  const [proofName, setProofName] = useState("");
  const [toast, setToast] = useState({ msg: "", visible: false });
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const proofInput = useRef<HTMLInputElement>(null);
  const user = useAuthUser();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  // The cart survives the trip to the sign-in page and back.
  const cartLoaded = useRef(false);
  useEffect(() => {
    try {
      const ids: unknown = JSON.parse(sessionStorage.getItem(CART_KEY) ?? "[]");
      if (Array.isArray(ids)) {
        const saved = ids.flatMap((id) => SKINS.filter((s) => s.id === id));
        if (saved.length > 0) setCart(saved);
      }
    } catch {
      // A broken saved cart just starts empty.
    }
    cartLoaded.current = true;
  }, []);
  useEffect(() => {
    if (!cartLoaded.current) return;
    sessionStorage.setItem(CART_KEY, JSON.stringify(cart.map((s) => s.id)));
  }, [cart]);

  const signOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    showToast("You have been signed out.");
  };

  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    [],
  );

  const showToast = (msg: string) => {
    setToast({ msg, visible: true });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), 2200);
  };

  const list = useMemo(
    () => filterSkins(SKINS, { game, rarity, search, sort }),
    [game, rarity, search, sort],
  );
  const total = cartTotal(cart);

  const resetFilters = () => {
    setGame(ALL_GAMES);
    setRarity("All");
    setSearch("");
    setSort("featured");
  };

  const addToCart = (skin: Skin) => {
    setCart((c) => [...c, skin]);
    showToast(`Added ${skin.name} to cart`);
  };

  const completePurchase = () => {
    const result = checkout(balance, cart, inventory, Boolean(user));
    if (!result.ok) {
      if (result.reason === "empty") {
        showToast("Your cart is empty.");
      } else if (result.reason === "signed-out") {
        void navigate({ to: "/auth" });
      } else {
        showToast("Insufficient balance. Please top up.");
        setTopupOpen(true);
      }
      return;
    }
    setBalance(result.balance);
    setInventory(result.inventory);
    setCart([]);
    setCartOpen(false);
    showToast("Purchase complete! Items added to Inventory.");
  };

  const addFunds = (amount: number) => {
    setBalance((b) => b + amount);
    setTopupOpen(false);
    showToast(`Added ${formatMoney(amount)} to balance`);
  };

  const copyDepositAddress = async () => {
    try {
      await navigator.clipboard.writeText(DEPOSIT_ADDRESS);
      showToast("Arbitrum ETH address copied!");
    } catch {
      showToast("Unable to copy address");
    }
  };

  const confirmManualDeposit = () => {
    const input = proofInput.current;
    const file = input?.files?.[0];
    if (!input || !file) {
      showToast("Please upload your payment proof first.");
      return;
    }
    input.value = "";
    setProofName("");
    setTopupOpen(false);
    showToast(`Deposit submitted (${file.name}) — awaiting verification.`);
  };

  const toggleTheme = () => document.documentElement.classList.toggle("dark");

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen flex flex-col transition-colors duration-200 antialiased font-sans">
      {/* Live Drop Ticker */}
      <div className="bg-slate-900 dark:bg-slate-900/90 border-b border-slate-800 py-2 overflow-hidden text-xs">
        <div className="animate-marquee gap-8 px-4">
          {[...DROPS, ...DROPS].map((d, i) => (
            <span key={i} className="flex items-center gap-8" aria-hidden={i >= DROPS.length}>
              <span className="text-slate-300 whitespace-nowrap">
                {d.emoji} {d.who} {d.verb} <strong>{d.item}</strong> — {d.price}
              </span>
              <span className="text-slate-700 mx-2">•</span>
            </span>
          ))}
        </div>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-30 bg-white/85 dark:bg-slate-950/85 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
          <a href="#" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-linear-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-extrabold text-lg shadow-lg shadow-indigo-500/25">
              S
            </div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white hidden min-[420px]:inline">
              Skin<span className="text-indigo-600 dark:text-indigo-400">Vault</span>
            </span>
          </a>

          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
            {user && (
              <>
                <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-2 sm:px-3 py-1.5 text-xs sm:text-sm">
                  <span className="text-slate-500 dark:text-slate-400 hidden sm:inline">Balance:</span>
                  <span data-testid="balance" className="font-bold font-mono text-slate-900 dark:text-white">
                    {formatMoney(balance)}
                  </span>
                </div>

                <button
                  onClick={() => setTopupOpen(true)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-semibold px-2.5 sm:px-3 py-2 rounded-xl transition shadow-xs cursor-pointer whitespace-nowrap"
                  aria-label="Top Up"
                >
                  +<span className="max-sm:hidden"> Top Up</span>
                </button>

                <button
                  onClick={() => setInventoryOpen(true)}
                  className={`relative ${NAV_BTN} text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-medium px-2.5 sm:px-3 py-2 whitespace-nowrap`}
                >
                  <span className="hidden sm:inline">Inventory</span>
                  <span className="sm:hidden">Inv</span>
                  <span className="ml-1 inline-flex items-center justify-center bg-indigo-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    {inventory.length}
                  </span>
                </button>
              </>
            )}

            <button
              onClick={() => setCartOpen(true)}
              className={`relative ${NAV_BTN} text-slate-700 dark:text-slate-200 p-2`}
              aria-label="Open Cart"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>

            {user ? (
              <button
                onClick={signOut}
                title={user.email ?? undefined}
                className={`${NAV_BTN} text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-medium px-2.5 sm:px-3 py-2 whitespace-nowrap`}
              >
                Sign out
              </button>
            ) : user === null ? (
              <div className="flex flex-col gap-1 shrink-0">
                <Link
                  to="/auth"
                  search={{ mode: "signup" }}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-1 rounded-lg transition shadow-xs whitespace-nowrap text-center"
                >
                  Sign up
                </Link>
                <Link
                  to="/auth"
                  className="bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-xs font-medium px-4 py-1 rounded-lg transition whitespace-nowrap text-center"
                >
                  Sign in
                </Link>
              </div>
            ) : null}

            <button
              onClick={toggleTheme}
              className={`${NAV_BTN} p-2 text-slate-600 dark:text-amber-400`}
              aria-label="Toggle theme"
            >
              <svg className="w-5 h-5 hidden dark:block" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
              <svg className="w-5 h-5 block dark:hidden" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Hero Banner */}
        <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-slate-900 via-indigo-950/80 to-slate-900 border border-slate-800 p-6 sm:p-8 lg:p-10 text-white">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 text-xs font-semibold">
                Instant Escrow • Verified Items
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                Trade &amp; Collect Rare{" "}
                <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-cyan-400">
                  Game Skins
                </span>
              </h1>
              <p className="text-slate-300 text-sm sm:text-base max-w-xl">
                Verified float values, authentic edition &amp; bundle details, and instant checkout across CS2,
                Valorant, Roblox, FIFA / EA FC, Call of Duty, Fortnite, Apex Legends, and Rocket League.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 shrink-0">
              <div className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-center">
                <div className="text-xl font-extrabold font-mono text-white">{SKINS.length}</div>
                <div className="text-[11px] text-slate-400 uppercase tracking-wider">Featured Drops</div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-center">
                <div className="text-xl font-extrabold font-mono text-emerald-400">{GAMES.length - 1}</div>
                <div className="text-[11px] text-slate-400 uppercase tracking-wider">Supported Games</div>
              </div>
            </div>
          </div>
        </section>

        {/* Game Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {GAMES.map((g) => (
            <button
              key={g}
              onClick={() => setGame(g)}
              aria-pressed={game === g}
              className={`px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
                game === g
                  ? "bg-indigo-600 text-white shadow-xs"
                  : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-500/50"
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        {/* Filters & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {RARITIES.map((r) => (
              <button
                key={r.id}
                onClick={() => setRarity(r.id)}
                aria-pressed={rarity === r.id}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition cursor-pointer ${
                  rarity === r.id
                    ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent"
                    : "bg-transparent border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-indigo-400"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search skins, weapons..."
              aria-label="Search skins"
              className="w-full min-w-0 sm:w-56 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortMode)}
              aria-label="Sort skins"
              className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
        </div>

        {/* Skins Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {list.length === 0 ? (
            <div className="col-span-full text-center py-16 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
              <p className="text-slate-500 dark:text-slate-400 font-medium">No skins match your filters.</p>
              <button
                onClick={resetFilters}
                className="mt-3 text-sm text-indigo-500 hover:underline font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            list.map((s) => {
              const r = RARITY_STYLES[s.rarity];
              return (
                <article
                  key={s.id}
                  className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col hover:border-indigo-500/50 transition-all shadow-xs hover:shadow-xl"
                >
                  <div className={`h-1 bg-linear-to-r ${r.bar}`} />
                  <div className="relative h-36 bg-slate-950/90 flex items-center justify-center p-4">
                    <span className="absolute top-2.5 left-2.5 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/10 text-slate-200 backdrop-blur-xs">
                      {s.game}
                    </span>
                    <span
                      className={`absolute top-2.5 right-2.5 text-[10px] font-semibold px-2 py-0.5 rounded-md border ${r.badge}`}
                    >
                      {r.label}
                    </span>
                    <div
                      className="w-full h-full"
                      aria-hidden="true"
                      dangerouslySetInnerHTML={{ __html: generateSkinSVG(s) }}
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{s.weapon}</p>
                      <h3 className="font-bold text-slate-900 dark:text-white text-base leading-snug">{s.name}</h3>
                      <div className="flex items-center justify-between gap-2 mt-2.5">
                        <span
                          className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${WEAR_COLORS[s.wear] ?? "text-slate-500 bg-slate-500/10"}`}
                        >
                          {s.wear}
                        </span>
                        <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{s.meta}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                      <span className="text-lg font-extrabold font-mono text-slate-900 dark:text-white">
                        {formatMoney(s.price)}
                      </span>
                      <button
                        onClick={() => addToCart(s)}
                        aria-label={`Add ${s.name} to cart`}
                        className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition cursor-pointer"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </main>

      {/* Footer / Contact Us */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-8 mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-500 dark:text-slate-400">
          <div className="text-center md:text-left space-y-1">
            <p className="font-bold text-sm text-slate-900 dark:text-white">
              Skin<span className="text-indigo-600 dark:text-indigo-400">Vault</span>
            </p>
            <p>© 2026 SkinVault. Demo marketplace for preview purposes.</p>
          </div>
          <div className="flex flex-col items-center md:items-end gap-2.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Contact Us
            </span>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="mailto:support@skinvault.gg"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 text-slate-700 dark:text-slate-200 font-medium transition"
              >
                <svg className="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span>support@skinvault.gg</span>
              </a>
              <a
                href="https://t.me/katinaadds"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-sky-500/10 border border-sky-500/30 hover:bg-sky-500/20 text-sky-600 dark:text-sky-400 font-semibold transition"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
                <span>@katinaadds</span>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Your Cart">
          <div onClick={() => setCartOpen(false)} className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs" />
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col shadow-2xl">
            <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h2 className="text-lg font-bold">Your Cart</h2>
              <button
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {cart.length === 0 ? (
                <p className="text-center text-sm text-slate-500 py-10">Your cart is empty.</p>
              ) : (
                cart.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700"
                  >
                    <div className="min-w-0">
                      <p className="font-bold text-sm">{item.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {item.game} • {formatMoney(item.price)}
                      </p>
                    </div>
                    <button
                      onClick={() => setCart((c) => c.filter((_, i) => i !== idx))}
                      className="text-xs text-rose-500 hover:underline font-medium cursor-pointer shrink-0"
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>
            <div className="p-5 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500 dark:text-slate-400">Subtotal</span>
                <span data-testid="cart-total" className="text-xl font-extrabold font-mono">
                  {formatMoney(total)}
                </span>
              </div>
              <button
                onClick={completePurchase}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition shadow-lg shadow-indigo-500/20 cursor-pointer"
              >
                {user ? "Complete Purchase" : "Sign in to buy"}
              </button>
              {!user && cart.length > 0 && (
                <p className="text-xs text-center text-slate-500 dark:text-slate-400">
                  You need an account to buy. Your cart will be waiting when you're back.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Top Up Modal */}
      {topupOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Top Up Balance"
        >
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-md max-h-[90vh] overflow-y-auto p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Top Up Balance</h3>
              <button
                onClick={() => setTopupOpen(false)}
                aria-label="Close top up"
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Quick Demo Credits</p>
              <div className="grid grid-cols-3 gap-2">
                {[100, 250, 500].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => addFunds(amount)}
                    className="py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 font-bold text-sm cursor-pointer"
                  >
                    +${amount}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative flex items-center py-1">
              <div className="grow border-t border-slate-200 dark:border-slate-800" />
              <span className="shrink-0 mx-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Or Manual Deposit
              </span>
              <div className="grow border-t border-slate-200 dark:border-slate-800" />
            </div>

            <div className="space-y-3 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-slate-900 dark:text-white">ETH Deposit</span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border border-indigo-500/30">
                  Arbitrum Network
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Send <strong>ETH on the Arbitrum One network</strong> to the address below, then upload your payment
                screenshot/receipt.
              </p>

              <div className="flex items-center gap-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2">
                <code className="text-[11px] sm:text-xs font-mono text-slate-800 dark:text-slate-200 break-all flex-1 select-all">
                  {DEPOSIT_ADDRESS}
                </code>
                <button
                  onClick={copyDepositAddress}
                  className="shrink-0 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-indigo-600 hover:text-white text-xs font-semibold transition cursor-pointer"
                >
                  Copy
                </button>
              </div>

              <div className="space-y-1.5 pt-1">
                <label htmlFor="payment-proof" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Upload Payment Proof
                </label>
                <input
                  id="payment-proof"
                  ref={proofInput}
                  type="file"
                  accept="image/*,.pdf"
                  onChange={(e) => setProofName(e.target.files?.[0]?.name ?? "")}
                  className="block w-full text-xs text-slate-500 dark:text-slate-400 file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-600 file:text-white hover:file:bg-indigo-500 cursor-pointer bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl"
                />
                {proofName && (
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400">Selected: {proofName}</p>
                )}
              </div>

              <button
                onClick={confirmManualDeposit}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition shadow-lg shadow-emerald-600/20 cursor-pointer"
              >
                Confirm Deposit
              </button>
            </div>

            <button
              onClick={() => setTopupOpen(false)}
              className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-medium cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Inventory Modal */}
      {inventoryOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Your Inventory"
        >
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-lg max-h-[80vh] flex flex-col shadow-2xl">
            <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-lg font-bold">Your Inventory</h3>
              <button
                onClick={() => setInventoryOpen(false)}
                aria-label="Close inventory"
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="p-5 overflow-y-auto space-y-3">
              {inventory.length === 0 ? (
                <p className="text-center text-sm text-slate-500 py-10">No skins purchased yet.</p>
              ) : (
                inventory.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700"
                  >
                    <div>
                      <p className="font-bold text-sm">{item.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {item.game} • {item.wear}
                      </p>
                    </div>
                    <span className="text-xs font-mono font-semibold text-emerald-500">Owned</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      <div
        role="status"
        className={`fixed bottom-5 right-5 z-[60] bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-medium px-4 py-2.5 rounded-xl shadow-xl pointer-events-none transition-opacity duration-200 ${
          toast.visible ? "opacity-100" : "opacity-0"
        }`}
      >
        {toast.msg}
      </div>
    </div>
  );
}
