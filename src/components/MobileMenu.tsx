import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { NAV_LINKS } from "../data/products";
import { useStore } from "../store/StoreContext";
import {
  ArrowRightIcon,
  BagIcon,
  HeartIcon,
  InstagramIcon,
  TikTokIcon,
  XIcon,
} from "./Icons";
import VipSignup from "./VipSignup";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function MobileMenu({ open, onClose }: Props) {
  const panelRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const { pathname } = useLocation();
  const { cartCount, wishlist, openDrawer } = useStore();

  useEffect(() => {
    const panel = panelRef.current;

    if (panel) {
      (panel as HTMLElement & { inert: boolean }).inert = !open;
    }

    if (!open) return;

    closeRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const openBag = () => {
    onClose();
    openDrawer();
  };

  return createPortal(
    <div
      className={`fixed inset-0 z-[70] lg:hidden ${
        open ? "" : "pointer-events-none"
      }`}
      aria-hidden={!open}
    >
      <button
        type="button"
        tabIndex={open ? 0 : -1}
        aria-label="Close menu"
        onClick={onClose}
        className={`absolute inset-0 h-full w-full cursor-default bg-black/45 backdrop-blur-md transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        ref={panelRef}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className={`absolute inset-y-0 left-0 flex h-dvh w-[88%] max-w-[22rem] flex-col border-r border-line bg-charcoal shadow-[30px_0_90px_-30px_rgba(0,0,0,0.95)] transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
          <Link to="/" onClick={onClose} className="flex flex-col">
            <span className="font-display text-[15px] font-bold uppercase leading-none tracking-[0.2em] text-white">
              Solo Tha General
            </span>
            <span className="mt-1.5 text-[7px] font-semibold uppercase leading-none tracking-[0.34em] text-gold">
              Street Team Exclusive
            </span>
          </Link>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-zinc-300 transition hover:border-white/30 hover:text-white"
          >
            <XIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-5">
          <p className="px-2 text-[8px] font-bold uppercase tracking-[0.3em] text-zinc-600">
            Menu
          </p>

          <nav className="mt-3 grid gap-0.5">
            {NAV_LINKS.map((link, index) => {
              const isActive = link.to === pathname;

              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={onClose}
                  aria-current={isActive ? "page" : undefined}
                  className={`group flex items-center justify-between gap-3 rounded-xl px-3 py-3 text-[12px] font-bold uppercase tracking-[0.18em] transition ${
                    isActive
                      ? "bg-white/[0.04] text-white"
                      : "text-zinc-400 hover:bg-white/[0.03] hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`text-[8px] font-semibold tracking-[0.2em] ${
                        isActive ? "text-gold" : "text-zinc-600"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {link.label}
                  </span>
                  <ArrowRightIcon
                    className={`h-3.5 w-3.5 transition ${
                      isActive
                        ? "text-gold"
                        : "text-zinc-600 group-hover:text-zinc-300"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="mt-5 grid grid-cols-2 gap-2">
            <Link
              to="/wishlist"
              onClick={onClose}
              className="flex items-center justify-between gap-2 rounded-xl border border-line bg-obsidian/60 px-3.5 py-3 text-[9px] font-bold uppercase tracking-[0.14em] text-zinc-300 transition hover:border-gold/40 hover:text-white"
            >
              <span className="flex items-center gap-2">
                <HeartIcon
                  filled={wishlist.length > 0}
                  className="h-3.5 w-3.5 text-gold"
                />
                Saved
              </span>
              <span className="text-gold">{wishlist.length}</span>
            </Link>

            <button
              type="button"
              onClick={openBag}
              className="flex items-center justify-between gap-2 rounded-xl border border-line bg-obsidian/60 px-3.5 py-3 text-[9px] font-bold uppercase tracking-[0.14em] text-zinc-300 transition hover:border-cobalt/50 hover:text-white"
            >
              <span className="flex items-center gap-2">
                <BagIcon className="h-3.5 w-3.5 text-cobalt" />
                Bag
              </span>
              <span className="text-cobalt">{cartCount}</span>
            </button>
          </div>

          <div className="my-5 h-px bg-gradient-to-r from-transparent via-line to-transparent" />

          <div className="rounded-2xl border border-gold/25 bg-gradient-to-br from-gold/[0.07] via-obsidian to-obsidian p-4">
            <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-gold">
              Street Team VIP Drop List
            </p>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">
              First access to every drop, restock alerts and an instant 10%
              welcome code.
            </p>
            <div className="mt-3">
              <VipSignup compact />
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2">
            <a
              href="https://www.instagram.com/streetteamexclusivetv"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram @streetteamexclusivetv"
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-zinc-400 transition hover:border-cobalt/50 hover:text-white"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href="https://www.tiktok.com/@solothegeneral"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok @solothegeneral"
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-zinc-400 transition hover:border-cobalt/50 hover:text-white"
            >
              <TikTokIcon className="h-4 w-4" />
            </a>
            <span className="ml-auto text-[8px] font-bold uppercase tracking-[0.18em] text-zinc-600">
              Las Vegas, NV
            </span>
          </div>
        </div>

        <div className="border-t border-line px-5 py-4">
          <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-zinc-600">
            © 2026 Solo Tha General · Represent your city.
          </p>
        </div>
      </aside>
    </div>,
    document.body,
  );
}
