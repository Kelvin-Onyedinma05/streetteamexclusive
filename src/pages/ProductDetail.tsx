import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  categories,
  productBySlug,
  relatedProducts,
} from "../data/products";
import { money } from "../lib/format";
import { imageSrcSet, imageWidth } from "../lib/images";
import { useStore } from "../store/StoreContext";
import ProductCard from "../components/ProductCard";
import {
  BagIcon,
  CheckIcon,
  HeartIcon,
  MinusIcon,
  PlusIcon,
  ShieldIcon,
  TruckIcon,
} from "../components/Icons";
import NotFound from "./NotFound";

const GALLERY_LABELS = ["Front", "Fabric", "Embroidery"];

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? productBySlug(slug) : undefined;
  const { addToCart, toggleWishlist, isSaved } = useStore();

  const [colorIndex, setColorIndex] = useState(0);
  const [size, setSize] = useState("M");
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (!product) return;
    setColorIndex(0);
    setSize(product.sizes.includes("M") ? "M" : product.sizes[0]);
    setQty(1);
    setActiveImage(0);
  }, [product]);

  if (!product) return <NotFound />;

  const category = categories.find((item) => item.slug === product.category);
  const color = product.colors[Math.min(colorIndex, product.colors.length - 1)];
  const saved = isSaved(product.id);
  const gallery = [
    product.image,
    "/images/fabric-1080.webp",
    "/images/detail-1080.webp",
  ];
  const gallerySet = (image: string) => imageSrcSet(image, [540, 1080]);
  const related = relatedProducts(product);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-14 pt-5 sm:px-6 sm:pt-8">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-zinc-500"
      >
        <Link to="/" className="transition hover:text-zinc-200">
          Home
        </Link>
        <span className="text-zinc-700">/</span>
        {category && (
          <>
            <Link
              to={`/collections/${category.slug}`}
              className="transition hover:text-zinc-200"
            >
              {category.label}
            </Link>
            <span className="text-zinc-700">/</span>
          </>
        )}
        <span className="text-zinc-300">{product.name}</span>
      </nav>

      <div className="mt-5 grid gap-6 lg:grid-cols-2 lg:gap-10">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-[#0d0d11]">
            <div className="aspect-[4/5] w-full overflow-hidden">
              <img
                src={gallery[activeImage]}
                srcSet={gallerySet(gallery[activeImage])}
                sizes="(min-width:1024px) 560px, 100vw"
                width={1080}
                height={1350}
                alt={`${product.name} — ${GALLERY_LABELS[activeImage]}`}
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            {product.badge && (
              <span className="absolute left-3 top-3 rounded-full border border-cobalt/40 bg-obsidian/85 px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.14em] text-cobalt backdrop-blur">
                {product.badge}
              </span>
            )}
          </div>

          <div className="mt-2 grid grid-cols-3 gap-2">
            {gallery.map((image, index) => (
              <button
                key={`${image}-${index}`}
                type="button"
                onClick={() => setActiveImage(index)}
                aria-label={`View ${GALLERY_LABELS[index]}`}
                aria-pressed={activeImage === index}
                className={`overflow-hidden rounded-lg border transition ${
                  activeImage === index
                    ? "border-cobalt ring-1 ring-cobalt/50"
                    : "border-line opacity-70 hover:opacity-100"
                }`}
              >
                <img
                  src={imageWidth(image, 540)}
                  width={540}
                  height={675}
                  alt={`${product.name} ${GALLERY_LABELS[index]}`}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-gold">
                {category?.label ?? "Solo Tha General"}
              </p>
              <h1 className="mt-2 font-display text-[26px] font-bold uppercase leading-[1.02] tracking-[0.01em] text-white sm:text-4xl">
                {product.name}
              </h1>
            </div>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
              aria-pressed={saved}
              className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition ${
                saved
                  ? "border-gold/60 bg-gold/15 text-gold"
                  : "border-line text-zinc-300 hover:text-white"
              }`}
            >
              <HeartIcon filled={saved} className="h-4.5 w-4.5" />
            </button>
          </div>

          <p className="mt-3 flex flex-wrap items-baseline gap-2">
            <span className="font-display text-2xl text-white">
              {money(product.price)}
            </span>
            {product.bundleEligible && (
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold">
                or any 2 tees for $35
              </span>
            )}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            {product.blurb}
          </p>

          <div className="mt-6">
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-500">
              Color — <span className="text-zinc-200">{color.name}</span>
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              {product.colors.map((option, index) => (
                <button
                  key={option.name}
                  type="button"
                  onClick={() => setColorIndex(index)}
                  aria-label={option.name}
                  aria-pressed={color.name === option.name}
                  title={option.name}
                  className={`h-8 w-8 rounded-full transition ${
                    color.name === option.name
                      ? "ring-2 ring-cobalt ring-offset-2 ring-offset-obsidian"
                      : "ring-1 ring-white/25 hover:ring-white/60"
                  }`}
                  style={{ backgroundColor: option.hex }}
                />
              ))}
            </div>
          </div>

          <div className="mt-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-500">
                Size
              </p>
              <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
                True to size · S–5XL
              </span>
            </div>
            <div className="mt-2.5 grid grid-cols-4 gap-1.5">
              {product.sizes.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setSize(option)}
                  aria-pressed={size === option}
                  className={`rounded-lg border py-2.5 text-[10px] font-bold uppercase tracking-[0.08em] transition ${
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

          <div className="mt-5 flex items-stretch gap-2.5">
            <div className="flex items-center rounded-lg border border-line">
              <button
                type="button"
                onClick={() => setQty((current) => Math.max(1, current - 1))}
                aria-label="Decrease quantity"
                className="grid h-11 w-10 place-items-center text-zinc-400 transition hover:text-white"
              >
                <MinusIcon className="h-3.5 w-3.5" />
              </button>
              <span className="w-7 text-center text-sm font-semibold text-white">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((current) => Math.min(9, current + 1))}
                aria-label="Increase quantity"
                className="grid h-11 w-10 place-items-center text-zinc-400 transition hover:text-white"
              >
                <PlusIcon className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => addToCart(product, color.name, size, qty)}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-royal px-4 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white transition hover:bg-cobalt active:scale-[0.99]"
            >
              <BagIcon className="h-4 w-4" />
              Add to Bag — {money(product.price * qty)}
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2 rounded-xl border border-line bg-charcoal/50 p-3 sm:grid-cols-3 sm:gap-1">
            <p className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.1em] text-zinc-400">
              <TruckIcon className="h-3.5 w-3.5 text-cobalt" />
              Free over $75
            </p>
            <p className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.1em] text-zinc-400">
              <CheckIcon className="h-3.5 w-3.5 text-gold" />
              {product.bundleEligible ? "2 for $35 eligible" : "Heavyweight build"}
            </p>
            <p className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.1em] text-zinc-400">
              <ShieldIcon className="h-3.5 w-3.5 text-cobalt" />
              Secured checkout
            </p>
          </div>

          <div className="mt-6 border-t border-line">
            <details className="group border-b border-line py-3.5" open>
              <summary className="flex cursor-pointer list-none items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-200">
                Product details
                <PlusIcon className="h-3.5 w-3.5 text-zinc-500 transition group-open:rotate-45" />
              </summary>
              <ul className="mt-2.5 space-y-1.5">
                {product.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2 text-[12px] leading-relaxed text-zinc-400"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cobalt" />
                    {detail}
                  </li>
                ))}
              </ul>
            </details>

            <details className="group border-b border-line py-3.5">
              <summary className="flex cursor-pointer list-none items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-200">
                Fabric &amp; fit
                <PlusIcon className="h-3.5 w-3.5 text-zinc-500 transition group-open:rotate-45" />
              </summary>
              <div className="mt-2.5 space-y-2 text-[12px] leading-relaxed text-zinc-400">
                <p>{product.fabric}.</p>
                <p>
                  Cut for a relaxed street fit with a slightly dropped shoulder.
                  Sizes run S–5XL; if you&apos;re between sizes, size up for
                  the boxy look.
                </p>
              </div>
            </details>

            <details className="group border-b border-line py-3.5">
              <summary className="flex cursor-pointer list-none items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-200">
                Shipping &amp; returns
                <PlusIcon className="h-3.5 w-3.5 text-zinc-500 transition group-open:rotate-45" />
              </summary>
              <div className="mt-2.5 space-y-2 text-[12px] leading-relaxed text-zinc-400">
                <p>
                  Free standard shipping on orders $75+. Orders under $75 ship
                  flat rate $7.95. Express available at checkout.
                </p>
                <p>30-day returns on unworn pieces with tags attached.</p>
              </div>
            </details>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-12 border-t border-line pt-8">
          <div className="flex items-end justify-between gap-3">
            <h2 className="font-display text-xl font-bold uppercase tracking-[0.04em] text-white sm:text-2xl">
              Complete the fit
            </h2>
            {category && (
              <Link
                to={`/collections/${category.slug}`}
                className="text-[9px] font-bold uppercase tracking-[0.16em] text-zinc-400 transition hover:text-white"
              >
                More {category.label}
              </Link>
            )}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
