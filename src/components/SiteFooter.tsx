import { Link } from "react-router-dom";
import { categories } from "../data/products";
import { InstagramIcon, TikTokIcon } from "./Icons";
import VipSignup from "./VipSignup";

const PAYMENTS = ["Visa", "Mastercard", "Apple Pay", "Cash App", "Zelle"];

export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-charcoal/40">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="grid gap-9 md:grid-cols-2 lg:grid-cols-[1.1fr_0.6fr_1fr]">
          <div className="min-w-0">
            <p className="font-display text-lg font-bold uppercase leading-none tracking-[0.2em] text-white">
              Solo Tha General
            </p>
            <p className="mt-2 text-[8px] font-semibold uppercase tracking-[0.34em] text-gold">
              Street Team Exclusive
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-400">
              Represent your city. Your style. Your brand. Premium heavyweight
              cotton, bold DTF prints and custom embroidery — sizes S–5XL, always.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <a
                href="https://www.instagram.com/streetteamexclusivetv"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full border border-line px-3 py-2 text-[9px] font-bold uppercase tracking-[0.14em] text-zinc-300 transition hover:border-cobalt/50 hover:text-white"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                @streetteamexclusivetv
              </a>
              <a
                href="https://www.tiktok.com/@solothegeneral"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full border border-line px-3 py-2 text-[9px] font-bold uppercase tracking-[0.14em] text-zinc-300 transition hover:border-cobalt/50 hover:text-white"
              >
                <TikTokIcon className="h-3.5 w-3.5" />
                @solothegeneral
              </a>
            </div>
          </div>

          <div className="min-w-0">
            <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-zinc-500">
              Shop
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  to="/shop"
                  className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-300 transition hover:text-white"
                >
                  Shop All
                </Link>
              </li>
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    to={`/collections/${category.slug}`}
                    className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-300 transition hover:text-white"
                  >
                    {category.label} — ${category.price}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/wishlist"
                  className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-300 transition hover:text-white"
                >
                  Saved
                </Link>
              </li>
            </ul>
          </div>

          <div className="min-w-0">
            <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-gold">
              Street Team VIP Drop List
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Get first access to every drop, plus an instant 10% welcome code.
            </p>
            <div className="mt-4">
              <VipSignup compact />
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
            © 2026 Solo Tha General · Street Team Exclusive · Las Vegas, NV
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            {PAYMENTS.map((payment) => (
              <span
                key={payment}
                className="rounded border border-line bg-obsidian/60 px-2 py-1 text-[8px] font-bold uppercase tracking-[0.12em] text-zinc-400"
              >
                {payment}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
