import { Link } from "react-router-dom";
import { productById, products } from "../data/products";
import { money } from "../lib/format";
import { imageWidth } from "../lib/images";
import { useStore } from "../store/StoreContext";
import {
  BagIcon,
  CheckIcon,
  LockIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
  TruckIcon,
  XIcon,
} from "./Icons";

export default function CartDrawer() {
  const {
    lines,
    isDrawerOpen,
    closeDrawer,
    setQty,
    removeLine,
    addToCart,
    subtotal,
    bundleSavings,
    discountedSubtotal,
    freeShippingRemaining,
    shippingProgress,
    cartCount,
  } = useStore();

  const beanie = products.find((product) => product.category === "beanies");
  const hasBeanie = beanie
    ? lines.some((line) => line.productId === beanie.id)
    : false;
  const showUpsell =
    Boolean(beanie) && !hasBeanie && freeShippingRemaining > 0 && lines.length > 0;

  return (
    <div
      className={`fixed inset-0 z-[80] ${isDrawerOpen ? "" : "pointer-events-none"}`}
      aria-hidden={!isDrawerOpen}
    >
      <button
        type="button"
        tabIndex={isDrawerOpen ? 0 : -1}
        aria-label="Close cart"
        onClick={closeDrawer}
        className={`absolute inset-0 h-full w-full bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
          isDrawerOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-line bg-charcoal shadow-2xl transition-transform duration-300 ease-out ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-4">
          <div>
            <p className="flex items-center gap-2 font-display text-lg font-semibold uppercase tracking-[0.08em] text-white">
              <BagIcon className="h-4.5 w-4.5 text-cobalt" />
              Your Bag
            </p>
            <p className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-500">
              {cartCount} {cartCount === 1 ? "item" : "items"}
            </p>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart"
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-zinc-300 transition hover:text-white"
          >
            <XIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="border-b border-line px-4 py-3">
          {freeShippingRemaining > 0 ? (
            <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-zinc-400">
              <TruckIcon className="h-3.5 w-3.5 text-cobalt" />
              <span className="text-gold">{money(freeShippingRemaining)}</span>
              away from free shipping
            </p>
          ) : (
            <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-emerald-400">
              <TruckIcon className="h-3.5 w-3.5" />
              Free shipping unlocked
            </p>
          )}
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cobalt to-gold transition-all duration-500"
              style={{ width: `${Math.min(100, shippingProgress * 100)}%` }}
            />
          </div>
        </div>

        {bundleSavings > 0 && (
          <div className="mx-4 mt-3 flex items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-2">
            <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-400">
              Bundle savings applied: −{money(bundleSavings)}
            </p>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-4 py-4">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 py-10 text-center">
              <div className="grid h-14 w-14 place-items-center rounded-full border border-line bg-obsidian">
                <BagIcon className="h-6 w-6 text-zinc-500" />
              </div>
              <p className="font-display text-base uppercase tracking-[0.1em] text-zinc-300">
                Your bag is empty
              </p>
              <p className="max-w-[15rem] text-xs leading-relaxed text-zinc-500">
                Any 2 tees for $35. Free shipping over $75. Fill it up.
              </p>
              <Link
                to="/"
                onClick={closeDrawer}
                className="mt-1 rounded-lg bg-royal px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white transition hover:bg-cobalt"
              >
                Shop the drop
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {lines.map((line) => {
                const product = productById(line.productId);
                if (!product) return null;

                return (
                  <li
                    key={line.key}
                    className="flex gap-3 rounded-xl border border-line bg-obsidian/50 p-2.5"
                  >
                    <Link
                      to={`/product/${product.slug}`}
                      onClick={closeDrawer}
                      className="shrink-0"
                    >
                      <img
                        src={imageWidth(product.image, 540)}
                        width={540}
                        height={675}
                        alt={product.name}
                        loading="lazy"
                        decoding="async"
                        className="h-[86px] w-[68px] rounded-lg object-cover"
                      />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={closeDrawer}
                          className="font-display text-[11px] font-semibold uppercase leading-tight tracking-[0.05em] text-zinc-100 transition hover:text-white"
                        >
                          {product.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeLine(line.key)}
                          aria-label={`Remove ${product.name}`}
                          className="shrink-0 text-zinc-500 transition hover:text-red-400"
                        >
                          <TrashIcon className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <p className="text-[10px] uppercase tracking-[0.12em] text-zinc-500">
                        {line.color} · {line.size}
                      </p>

                      <div className="mt-auto flex items-center justify-between gap-2">
                        <div className="flex items-center rounded-md border border-line">
                          <button
                            type="button"
                            onClick={() => setQty(line.key, line.qty - 1)}
                            aria-label="Decrease quantity"
                            className="grid h-7 w-7 place-items-center text-zinc-400 transition hover:text-white"
                          >
                            <MinusIcon className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center text-[11px] font-semibold text-white">
                            {line.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => setQty(line.key, line.qty + 1)}
                            aria-label="Increase quantity"
                            className="grid h-7 w-7 place-items-center text-zinc-400 transition hover:text-white"
                          >
                            <PlusIcon className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="font-display text-sm text-white">
                          {money(product.price * line.qty)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}

          {showUpsell && beanie && (
            <div className="mt-4 rounded-xl border border-gold/30 bg-gold/5 p-3">
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-gold">
                Unlock free shipping
              </p>
              <div className="mt-2 flex items-center gap-3">
                <img
                  src={imageWidth(beanie.image, 540)}
                  width={540}
                  height={675}
                  alt={beanie.name}
                  loading="lazy"
                  decoding="async"
                  className="h-14 w-11 rounded-md object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[10px] font-semibold uppercase tracking-[0.08em] text-zinc-200">
                    Chrome Patch Cuffed Beanie
                  </p>
                  <p className="text-[10px] text-zinc-500">{money(beanie.price)}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    addToCart(beanie, beanie.colors[0].name, beanie.sizes[0])
                  }
                  className="shrink-0 rounded-md border border-gold/50 px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-gold transition hover:bg-gold hover:text-obsidian"
                >
                  Add
                </button>
              </div>
            </div>
          )}
        </div>

        {lines.length > 0 && (
          <div className="border-t border-line px-4 py-4">
            <dl className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between text-zinc-400">
                <dt>Subtotal</dt>
                <dd className="text-zinc-200">{money(subtotal)}</dd>
              </div>
              {bundleSavings > 0 && (
                <div className="flex items-center justify-between text-emerald-400">
                  <dt>Bundle discount</dt>
                  <dd>−{money(bundleSavings)}</dd>
                </div>
              )}
              <div className="flex items-center justify-between text-zinc-400">
                <dt>Shipping</dt>
                <dd>
                  {discountedSubtotal >= 75 ? "Free" : money(7.95)}
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-line pt-2 text-sm font-semibold text-white">
                <dt className="uppercase tracking-[0.12em]">Total</dt>
                <dd className="font-display text-base">
                  {money(discountedSubtotal + (discountedSubtotal >= 75 ? 0 : 7.95))}
                </dd>
              </div>
            </dl>

            <Link
              to="/checkout"
              onClick={closeDrawer}
              className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-cobalt to-royal px-4 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white shadow-[0_16px_36px_-20px_rgba(14,165,233,0.9)] transition hover:from-[#38bdf8] hover:to-cobalt active:scale-[0.99]"
            >
              <LockIcon className="h-3.5 w-3.5" />
              Secure Checkout
            </Link>

            <p className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[8px] font-bold uppercase tracking-[0.14em] text-zinc-500">
              <span>Card</span>
              <span className="text-zinc-700">·</span>
              <span>Apple Pay</span>
              <span className="text-zinc-700">·</span>
              <span>Cash App</span>
              <span className="text-zinc-700">·</span>
              <span>Zelle</span>
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
