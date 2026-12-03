import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { NAV_LINKS } from "../data/products";
import { useStore } from "../store/StoreContext";
import { BagIcon, HeartIcon, MenuIcon } from "./Icons";
import MobileMenu from "./MobileMenu";

const TICKER = [
  "Any 2 Tees · $35",
  "Free Shipping Over $75",
  "Sizes S–5XL",
  "Las Vegas · West Coast",
];

export default function SiteHeader() {
  const { cartCount, wishlist, openDrawer } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-obsidian/90 backdrop-blur-xl">
      <div className="border-b border-line/70 bg-charcoal">
        <div className="mx-auto hidden h-8 max-w-7xl items-center justify-center gap-7 px-6 sm:flex">
          {TICKER.slice(0, 3).map((item) => (
            <span
              key={item}
              className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.24em] text-zinc-400"
            >
              <span className="h-1 w-1 rounded-full bg-gold" />
              {item}
            </span>
          ))}
        </div>

        <div className="overflow-hidden sm:hidden">
          <div className="marquee-track flex w-max gap-6 whitespace-nowrap py-2 text-[8px] font-bold uppercase tracking-[0.24em] text-zinc-400">
            {[...TICKER, ...TICKER].map((item, index) => (
              <span key={`${item}-${index}`} className="flex items-center gap-6">
                <span>{item}</span>
                <span className="text-gold">◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-2 px-3 sm:h-16 sm:px-6">
        <div className="flex min-w-0 items-center gap-1">
          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            className="-ml-1.5 grid h-9 w-9 shrink-0 place-items-center rounded-full text-zinc-300 transition hover:bg-white/5 hover:text-white lg:hidden"
          >
            <MenuIcon className="h-5 w-5" />
          </button>

          <Link to="/" className="flex min-w-0 flex-col">
            <span className="truncate font-display text-[15px] font-bold uppercase leading-none tracking-[0.2em] text-white sm:text-lg">
              Solo Tha General
            </span>
            <span className="mt-1.5 truncate text-[7px] font-semibold uppercase leading-none tracking-[0.34em] text-gold sm:text-[8px]">
              Street Team Exclusive
            </span>
          </Link>
        </div>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = link.to === pathname;

            return (
              <Link
                key={link.to}
                to={link.to}
                aria-current={isActive ? "page" : undefined}
                className={`flex items-center gap-2 rounded-full px-3 py-2 text-[10px] font-bold uppercase tracking-[0.2em] transition ${
                  isActive ? "text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                <span
                  className={`h-1 w-1 rounded-full transition ${
                    isActive ? "bg-gold" : "bg-transparent"
                  }`}
                />
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-0.5 sm:gap-1">
          <Link
            to="/wishlist"
            aria-label={`Saved items (${wishlist.length})`}
            className="relative grid h-9 w-9 place-items-center rounded-full text-zinc-300 transition hover:bg-white/5 hover:text-white"
          >
            <HeartIcon filled={wishlist.length > 0} className="h-[19px] w-[19px]" />
            {wishlist.length > 0 && (
              <span className="absolute right-0 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[9px] font-bold text-obsidian">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open bag (${cartCount} items)`}
            className="relative grid h-9 w-9 place-items-center rounded-full text-zinc-300 transition hover:bg-white/5 hover:text-white"
          >
            <BagIcon className="h-[19px] w-[19px]" />
            {cartCount > 0 && (
              <span className="absolute right-0 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-royal px-1 text-[9px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
