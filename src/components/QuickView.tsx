import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { money } from "../lib/format";
import { imageSrcSet } from "../lib/images";
import { useStore } from "../store/StoreContext";
import type { Product } from "../data/products";
import { ArrowRightIcon, BagIcon, CheckIcon, XIcon } from "./Icons";

type Props = {
  product: Product;
  open: boolean;
  onClose: () => void;
};

export default function QuickView({ product, open, onClose }: Props) {
  const { addToCart } = useStore();
  const [color, setColor] = useState(product.colors[0].name);
  const [size, setSize] = useState(
    product.sizes.includes("M") ? "M" : product.sizes[0],
  );

  useEffect(() => {
    if (!open) return;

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

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} quick view`}
    >
      <button
        type="button"
        aria-label="Close quick view"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-black/75 backdrop-blur-sm"
      />

      <div className="relative z-10 flex max-h-[92dvh] w-full flex-col overflow-y-auto rounded-t-2xl border border-line bg-charcoal sm:max-w-3xl sm:rounded-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-20 grid h-8 w-8 place-items-center rounded-full border border-line bg-obsidian/80 text-zinc-300 backdrop-blur transition hover:text-white"
        >
          <XIcon className="h-4 w-4" />
        </button>

        <div className="grid sm:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden sm:rounded-l-2xl">
            <img
              src={product.image}
              srcSet={imageSrcSet(product.image, [540, 1080])}
              sizes="(min-width:640px) 384px, 100vw"
              width={1080}
              height={1350}
              alt={product.name}
              decoding="async"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent sm:hidden" />
          </div>

          <div className="flex flex-col gap-4 p-4 sm:p-6">
            {product.badge && (
              <span className="w-fit rounded-full border border-gold/40 bg-gold/10 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.16em] text-gold">
                {product.badge}
              </span>
            )}

            <div>
              <h3 className="font-display text-xl font-semibold uppercase leading-tight tracking-[0.03em] text-white">
                {product.name}
              </h3>
              <p className="mt-1.5 font-display text-lg text-white">
                {money(product.price)}
                {product.bundleEligible && (
                  <span className="ml-2 text-[10px] font-sans font-semibold uppercase tracking-[0.12em] text-gold">
                    or any 2 for $35
                  </span>
                )}
              </p>
            </div>

            <p className="text-xs leading-relaxed text-zinc-400">{product.blurb}</p>

            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                Color — <span className="text-zinc-300">{color}</span>
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {product.colors.map((option) => (
                  <button
                    key={option.name}
                    type="button"
                    onClick={() => setColor(option.name)}
                    aria-label={option.name}
                    aria-pressed={color === option.name}
                    className={`h-6 w-6 rounded-full transition ${
                      color === option.name
                        ? "ring-2 ring-cobalt ring-offset-2 ring-offset-charcoal"
                        : "ring-1 ring-white/25 hover:ring-white/60"
                    }`}
                    style={{ backgroundColor: option.hex }}
                  />
                ))}
              </div>
            </div>

            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                Size
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {product.sizes.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSize(option)}
                    aria-pressed={size === option}
                    className={`min-w-9 rounded-md border px-2.5 py-1.5 text-[10px] font-bold transition ${
                      size === option
                        ? "border-cobalt/70 bg-cobalt/15 text-cobalt"
                        : "border-line text-zinc-400 hover:border-white/25 hover:text-zinc-200"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <ul className="space-y-1.5 border-t border-line pt-3">
              {product.details.slice(0, 3).map((detail) => (
                <li
                  key={detail}
                  className="flex items-start gap-2 text-[11px] leading-relaxed text-zinc-400"
                >
                  <CheckIcon className="mt-0.5 h-3 w-3 shrink-0 text-cobalt" />
                  {detail}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => {
                addToCart(product, color, size);
                onClose();
              }}
              className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#2f6bf0] to-royal px-4 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-[0_14px_30px_-18px_rgba(37,99,235,0.95)] transition hover:from-cobalt hover:to-royal active:scale-[0.99]"
            >
              <BagIcon className="h-4 w-4" />
              Add to Bag — {money(product.price)}
            </button>

            <Link
              to={`/product/${product.slug}`}
              onClick={onClose}
              className="flex items-center justify-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-400 transition hover:text-white"
            >
              View full details
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
