import { useState, type MouseEvent } from "react";
import { Link } from "react-router-dom";
import {
  products,
  productsByCategory,
  type CategorySlug,
} from "../data/products";
import BundleBuilder from "../components/BundleBuilder";
import CategoryTabs from "../components/CategoryTabs";
import ProductCard from "../components/ProductCard";
import VipSignup from "../components/VipSignup";
import { ArrowRightIcon, CheckIcon, SparkIcon } from "../components/Icons";

const HERO_PILLS = ["Premium Cotton", "Bold DTF & Embroidery", "Sizes S–5XL"];

const STATS = [
  { value: "S–5XL", label: "Inclusive sizing" },
  { value: "2/$35", label: "Mix & match tees" },
  { value: "6.5oz", label: "Heavyweight cotton" },
  { value: "$75+", label: "Free shipping" },
];

const MARQUEE = [
  "Premium Heavyweight Cotton",
  "Bold DTF Prints",
  "Custom Embroidery",
  "Sizes S–5XL",
  "Any 2 Tees $35",
  "Free Shipping $75+",
  "Las Vegas · West Coast",
];

const HIGHLIGHTS = [
  {
    title: "Premium heavyweight cotton",
    body: "6.5 oz tees and 12 oz fleece that hold their shape wash after wash.",
  },
  {
    title: "Bold DTF & custom embroidery",
    body: "Chrome-blue script, chenille patches and prints built to survive the city.",
  },
  {
    title: "Inclusive sizing S–5XL",
    body: "Every drop runs S through 5XL. No limited runs, no gatekeeping.",
  },
];

const VIP_PERKS = [
  "Early access to every drop",
  "Restock alerts before they sell out",
  "10% off your first order",
];

export default function Home() {
  const [filter, setFilter] = useState<"all" | CategorySlug>("all");
  const visibleProducts =
    filter === "all" ? products : productsByCategory(filter);

  const jumpToBundle = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document
      .getElementById("bundle")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img
          src="/images/hero-1600.webp"
          srcSet="/images/hero-540.webp 540w, /images/hero-900.webp 900w, /images/hero-1600.webp 1600w"
          sizes="100vw"
          width={1392}
          height={752}
          alt="Solo Tha General streetwear campaign on a Las Vegas street at night"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[center_35%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/75 to-obsidian/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/75 via-obsidian/20 to-transparent" />

        <div className="relative mx-auto flex min-h-[86svh] max-w-7xl flex-col justify-end px-4 pb-10 pt-16 sm:px-6 sm:pb-16">
          <div className="max-w-2xl">
            <p className="hero-rise flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.32em] text-gold sm:text-[10px]">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              The Las Vegas &amp; West Coast Drop
            </p>

            <h1 className="hero-rise hero-rise-1 mt-3 font-display text-[38px] font-bold uppercase leading-[0.94] tracking-[0.005em] text-white sm:text-6xl lg:text-7xl">
              Represent your city.
              <br />
              <span className="text-cobalt">Your style.</span> Your brand.
            </h1>

            <p className="hero-rise hero-rise-2 mt-4 max-w-lg text-sm leading-relaxed text-zinc-300">
              Heavyweight cotton tees, bold DTF prints and custom embroidery for
              the ones who move different. Sizes S–5XL, always.
            </p>

            <div className="hero-rise hero-rise-2 mt-5 flex flex-wrap gap-2">
              {HERO_PILLS.map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-line bg-obsidian/60 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-zinc-300 backdrop-blur"
                >
                  {pill}
                </span>
              ))}
            </div>

            <div className="hero-rise hero-rise-3 mt-6 grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap">
              <Link
                to="/collections/tees"
                className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-cobalt to-royal px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white shadow-[0_18px_40px_-20px_rgba(14,165,233,0.9)] transition hover:from-[#38bdf8] hover:to-cobalt active:scale-[0.99]"
              >
                Shop Latest Drop
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <a
                href="#bundle"
                onClick={jumpToBundle}
                className="flex items-center justify-center gap-2 rounded-lg border border-gold/70 bg-obsidian/40 px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.18em] text-gold backdrop-blur transition hover:border-gold hover:bg-gold/15"
              >
                Build 2-for-$35 Bundle
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-charcoal/40">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-line/70 px-4 sm:grid-cols-4 sm:px-6">
          {STATS.map((stat) => (
            <div key={stat.label} className="px-3 py-4 text-center sm:py-5">
              <p className="font-display text-lg font-semibold uppercase tracking-[0.04em] text-white sm:text-xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.16em] text-zinc-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="bundle"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 py-10 sm:px-6 sm:py-14"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.3em] text-gold">
              <span className="h-px w-6 bg-gold/50" />
              The Bundle Builder
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-none tracking-[0.01em] text-white sm:text-4xl">
              Mix &amp; match — 2 tees for $35
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-zinc-400">
            Pick two tees, lock your color and size, and the $5 discount applies
            itself in the bag.
          </p>
        </div>

        <div className="mt-5">
          <BundleBuilder />
        </div>
      </section>

      <div className="overflow-hidden border-y border-line bg-charcoal/40 py-2.5">
        <div className="marquee-track flex w-max gap-8 whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.3em] text-zinc-500">
          {[...MARQUEE, ...MARQUEE].map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center gap-8">
              <span>{item}</span>
              <span className="text-gold">◆</span>
            </span>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pt-14">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.3em] text-gold">
              <span className="h-px w-6 bg-gold/50" />
              Shop the drop
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-none tracking-[0.01em] text-white sm:text-4xl">
              The Catalog
            </h2>
          </div>
          <Link
            to="/collections/tees"
            className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-400 transition hover:text-white"
          >
            Shop tees
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-5">
          <CategoryTabs
            active={filter}
            onSelect={(key) => setFilter(key as "all" | CategorySlug)}
          />
        </div>

        <p className="mt-3 text-[9px] font-bold uppercase tracking-[0.18em] text-zinc-500">
          {visibleProducts.length} of {products.length} pieces
        </p>

        <div className="mt-3 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-charcoal/40">
        <div className="mx-auto grid max-w-7xl gap-7 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-2 lg:items-center lg:gap-12">
          <div className="relative overflow-hidden rounded-2xl border border-line">
            <img
              src="/images/street-1080.webp"
              srcSet="/images/street-540.webp 540w, /images/street-1080.webp 1080w"
              sizes="(min-width:1024px) 560px, 100vw"
              width={1080}
              height={1350}
              alt="Street Team Exclusive crew in black streetwear on a Las Vegas alley at night"
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover sm:aspect-[5/4] lg:aspect-[4/5]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
            <p className="absolute bottom-3 left-3 rounded-full border border-line bg-obsidian/80 px-3 py-1 text-[8px] font-bold uppercase tracking-[0.2em] text-gold backdrop-blur">
              Las Vegas, NV
            </p>
          </div>

          <div>
            <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.3em] text-cobalt">
              <span className="h-px w-6 bg-cobalt/50" />
              Street Team Exclusive
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-[0.98] tracking-[0.01em] text-white sm:text-4xl">
              Built for the city.
              <br />
              Made for the team.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
              SOLO THA GENERAL started as a few tees for the crew and turned into
              a West Coast uniform. Chrome-blue script, championship gold, and
              nothing that doesn&apos;t survive the city.
            </p>

            <ul className="mt-5 space-y-3.5">
              {HIGHLIGHTS.map((highlight) => (
                <li key={highlight.title} className="flex gap-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-cobalt/30 bg-cobalt/10 text-cobalt">
                    <CheckIcon className="h-3 w-3" />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-zinc-200">
                      {highlight.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                      {highlight.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <Link
              to="/collections/tees"
              className="mt-6 inline-flex items-center gap-2 rounded-lg border border-line bg-charcoal px-4 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-white transition hover:border-white/30"
            >
              Shop the latest drop
              <ArrowRightIcon className="h-3.5 w-3.5 text-gold" />
            </Link>
          </div>
        </div>
      </section>

      <section id="vip" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-charcoal via-obsidian to-obsidian p-5 sm:p-9">
          <div className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-gold/10 blur-3xl" />
          <div className="relative grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10">
            <div>
              <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.3em] text-gold">
                <span className="h-px w-6 bg-gold/50" />
                <SparkIcon className="h-3.5 w-3.5" />
                Street Team VIP Drop List
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold uppercase leading-tight tracking-[0.01em] text-white sm:text-3xl">
                First access.
                <br />
                Ten percent off.
              </h2>
              <ul className="mt-4 space-y-2">
                {VIP_PERKS.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-center gap-2 text-[11px] text-zinc-300"
                  >
                    <CheckIcon className="h-3.5 w-3.5 shrink-0 text-cobalt" />
                    {perk}
                  </li>
                ))}
              </ul>
            </div>

            <VipSignup />
          </div>
        </div>
      </section>
    </>
  );
}
