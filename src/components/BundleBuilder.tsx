import { useState } from "react";
import { products } from "../data/products";
import { money } from "../lib/format";
import { imageWidth } from "../lib/images";
import { useStore } from "../store/StoreContext";
import { ArrowRightIcon, CheckIcon } from "./Icons";

const TEE_PRODUCTS = products.filter((product) => product.category === "tees");

type Slot = {
  productId: string;
  color: string;
  size: string;
};

const INITIAL_SLOTS: Slot[] = [
  {
    productId: TEE_PRODUCTS[0].id,
    color: TEE_PRODUCTS[0].colors[0].name,
    size: "M",
  },
  {
    productId: TEE_PRODUCTS[1].id,
    color: TEE_PRODUCTS[1].colors[0].name,
    size: "M",
  },
];

export default function BundleBuilder() {
  const { addToCart } = useStore();
  const [slots, setSlots] = useState<Slot[]>(INITIAL_SLOTS);

  const updateSlot = (index: number, patch: Partial<Slot>) => {
    setSlots((current) =>
      current.map((slot, slotIndex) =>
        slotIndex === index ? { ...slot, ...patch } : slot,
      ),
    );
  };

  const addBundle = () => {
    slots.forEach((slot) => {
      const product = TEE_PRODUCTS.find((item) => item.id === slot.productId);
      if (product) addToCart(product, slot.color, slot.size);
    });
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-charcoal via-obsidian to-obsidian p-4 sm:p-6">
      <div className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-cobalt/15 blur-3xl" />

      <div className="relative grid gap-3 md:grid-cols-2">
        {slots.map((slot, index) => {
          const product =
            TEE_PRODUCTS.find((item) => item.id === slot.productId) ??
            TEE_PRODUCTS[0];

          return (
            <div
              key={index}
              className="rounded-xl border border-line bg-obsidian/60 p-3 sm:p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-zinc-500">
                  Tee 0{index + 1}
                </p>
                <p className="font-display text-sm text-white">
                  {money(product.price)}
                </p>
              </div>

              <p className="mt-2 truncate font-display text-[11px] font-semibold uppercase tracking-[0.06em] text-zinc-200">
                {product.name}
              </p>

              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {TEE_PRODUCTS.map((tee) => {
                  const isSelected = tee.id === slot.productId;

                  return (
                    <button
                      key={tee.id}
                      type="button"
                      onClick={() =>
                        updateSlot(index, {
                          productId: tee.id,
                          color: tee.colors[0].name,
                        })
                      }
                      aria-label={`Choose ${tee.name}`}
                      aria-pressed={isSelected}
                      className={`overflow-hidden rounded-lg border transition ${
                        isSelected
                          ? "border-cobalt ring-1 ring-cobalt/60"
                          : "border-line opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={imageWidth(tee.image, 540)}
                        alt={tee.name}
                        loading="lazy"
                        className="aspect-[4/5] w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {product.colors.map((option) => (
                    <button
                      key={option.name}
                      type="button"
                      onClick={() => updateSlot(index, { color: option.name })}
                      aria-label={option.name}
                      aria-pressed={slot.color === option.name}
                      title={option.name}
                      className={`h-5 w-5 rounded-full transition ${
                        slot.color === option.name
                          ? "ring-2 ring-cobalt ring-offset-2 ring-offset-obsidian"
                          : "ring-1 ring-white/25 hover:ring-white/60"
                      }`}
                      style={{ backgroundColor: option.hex }}
                    />
                  ))}
                </div>
                <p className="truncate text-[9px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
                  {slot.color}
                </p>
              </div>

              <div className="mt-2 flex flex-wrap gap-1">
                {product.sizes.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => updateSlot(index, { size: option })}
                    aria-pressed={slot.size === option}
                    className={`min-w-7 rounded border px-1.5 py-1 text-[9px] font-bold transition ${
                      slot.size === option
                        ? "border-cobalt/70 bg-cobalt/15 text-cobalt"
                        : "border-line text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="relative mt-4 flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-500">
              Bundle total
            </p>
            <p className="mt-0.5 flex items-baseline gap-2">
              <span className="font-display text-sm text-zinc-500 line-through">
                $40
              </span>
              <span className="font-display text-2xl text-white">$35</span>
            </p>
          </div>
          <span className="flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-emerald-400">
            <CheckIcon className="h-3 w-3" />
            Save $5
          </span>
        </div>

        <button
          type="button"
          onClick={addBundle}
          className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#2f6bf0] to-royal px-4 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-white shadow-[0_14px_30px_-18px_rgba(37,99,235,0.95)] transition hover:from-cobalt hover:to-royal active:scale-[0.99]"
        >
          Add Both to Cart — $35
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
