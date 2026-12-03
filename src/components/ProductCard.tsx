import { useState } from "react";
import { Link } from "react-router-dom";
import { money } from "../lib/format";
import { imageSrcSet } from "../lib/images";
import { useStore } from "../store/StoreContext";
import type { Product } from "../data/products";
import { BagIcon, HeartIcon } from "./Icons";
import QuickView from "./QuickView";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isSaved } = useStore();
  const saved = isSaved(product.id);
  const [color, setColor] = useState(product.colors[0].name);
  const [size, setSize] = useState(
    product.sizes.includes("M") ? "M" : product.sizes[0],
  );
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const multipleSizes = product.sizes.length > 1;
  const multipleColors = product.colors.length > 1;
  const dealBadge = product.badge?.toLowerCase().includes("2 for") ?? false;
  const imageSet = imageSrcSet(product.image, [540, 1080]);

  return (
    <>
      <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:shadow-[0_28px_60px_-34px_rgba(0,0,0,0.95)]">
        <div className="relative overflow-hidden bg-[#0d0d11]">
          <Link to={`/product/${product.slug}`} aria-label={product.name} className="block">
            <div className="aspect-[4/5] w-full overflow-hidden">
              <img
                src={product.image}
                srcSet={imageSet}
                sizes="(min-width:1024px) 300px, (min-width:640px) 45vw, 46vw"
                width={1080}
                height={1350}
                alt={product.name}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
            </div>
          </Link>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

          {product.badge && (
            <span
              className={`absolute left-2.5 top-2.5 max-w-[75%] rounded-full border bg-obsidian/85 px-2 py-[3px] text-[8px] font-bold uppercase tracking-[0.12em] backdrop-blur sm:text-[9px] ${
                dealBadge
                  ? "border-gold/45 text-gold"
                  : "border-cobalt/40 text-cobalt"
              }`}
            >
              {product.badge}
            </span>
          )}

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
            aria-pressed={saved}
            className={`absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full border backdrop-blur transition ${
              saved
                ? "border-gold/60 bg-gold/15 text-gold"
                : "border-line bg-obsidian/70 text-zinc-300 hover:text-white"
            }`}
          >
            <HeartIcon filled={saved} className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setQuickViewOpen(true)}
            className="absolute inset-x-2.5 bottom-2.5 rounded-full border border-line/80 bg-obsidian/80 py-2 text-[9px] font-bold uppercase tracking-[0.18em] text-zinc-100 backdrop-blur transition hover:bg-obsidian sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100"
          >
            Quick View
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-2.5 p-3 sm:p-3.5">
          <div className="flex items-start justify-between gap-2">
            <Link
              to={`/product/${product.slug}`}
              className="font-display text-[12px] font-semibold uppercase leading-tight tracking-[0.05em] text-zinc-100 transition hover:text-white sm:text-sm"
            >
              {product.name}
            </Link>
            <span className="shrink-0 font-display text-sm text-white">
              {money(product.price)}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {product.colors.map((option) => (
              <button
                key={option.name}
                type="button"
                onClick={() => setColor(option.name)}
                aria-label={option.name}
                aria-pressed={color === option.name}
                title={option.name}
                className={`h-3.5 w-3.5 rounded-full transition ${
                  color === option.name
                    ? "ring-2 ring-cobalt ring-offset-2 ring-offset-charcoal"
                    : "ring-1 ring-white/25 hover:ring-white/60"
                }`}
                style={{ backgroundColor: option.hex }}
              />
            ))}
            <span className="ml-0.5 text-[10px] text-zinc-500">
              {product.colors.length} {multipleColors ? "colors" : "color"}
            </span>
          </div>

          {multipleSizes ? (
            <div className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-0.5 no-scrollbar">
              {product.sizes.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSize(option)}
                  aria-pressed={size === option}
                  className={`shrink-0 rounded-md border px-2 py-1 text-[9px] font-bold tracking-wide transition ${
                    size === option
                      ? "border-cobalt/70 bg-cobalt/15 text-cobalt"
                      : "border-line text-zinc-400 hover:border-white/25 hover:text-zinc-200"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          ) : (
            <p className="text-[10px] uppercase tracking-[0.14em] text-zinc-500">
              {product.sizes[0]}
            </p>
          )}

          <button
            type="button"
            onClick={() => addToCart(product, color, size)}
            className="mt-auto flex items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#2f6bf0] to-royal px-3 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white shadow-[0_14px_30px_-18px_rgba(37,99,235,0.95)] transition hover:from-cobalt hover:to-royal active:scale-[0.99]"
          >
            <BagIcon className="h-3.5 w-3.5" />
            Add to Cart
          </button>
        </div>
      </article>

      <QuickView
        product={product}
        open={quickViewOpen}
        onClose={() => setQuickViewOpen(false)}
      />
    </>
  );
}
