import { Link } from "react-router-dom";
import { products } from "../data/products";
import { useStore } from "../store/StoreContext";
import ProductCard from "../components/ProductCard";
import { HeartIcon } from "../components/Icons";

export default function Wishlist() {
  const { wishlist } = useStore();
  const saved = products.filter((product) => wishlist.includes(product.id));

  return (
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-7 sm:px-6 sm:pt-10">
      <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-gold">
        Your saved pieces
      </p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-display text-[34px] font-bold uppercase leading-none tracking-[0.01em] text-white sm:text-5xl">
          Wishlist
        </h1>
        <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-zinc-500">
          {saved.length} {saved.length === 1 ? "piece" : "pieces"} saved
        </p>
      </div>

      {saved.length === 0 ? (
        <div className="mt-8 flex flex-col items-center rounded-2xl border border-line bg-charcoal/50 px-5 py-14 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-full border border-line bg-obsidian text-zinc-500">
            <HeartIcon className="h-6 w-6" />
          </span>
          <p className="mt-4 font-display text-lg uppercase tracking-[0.08em] text-zinc-200">
            Nothing saved yet
          </p>
          <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-zinc-500">
            Tap the heart on any piece to keep it here for later. Saved items stay
            on this device.
          </p>
          <Link
            to="/"
            className="mt-5 rounded-lg bg-royal px-5 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-cobalt"
          >
            Shop the drop
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {saved.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
