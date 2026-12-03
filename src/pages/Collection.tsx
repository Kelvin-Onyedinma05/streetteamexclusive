import { Link, useParams } from "react-router-dom";
import {
  categories,
  products,
  productsByCategory,
} from "../data/products";
import CategoryTabs from "../components/CategoryTabs";
import ProductCard from "../components/ProductCard";
import NotFound from "./NotFound";

export default function Collection() {
  const { slug } = useParams<{ slug: string }>();
  const category = slug
    ? categories.find((item) => item.slug === slug)
    : undefined;

  if (slug && !category) return <NotFound />;

  const items = category ? productsByCategory(category.slug) : products;
  const label = category ? category.label : "Shop All";
  const blurb = category
    ? category.blurb
    : "The whole drop in one place — heavyweight tees, fleece hoodies, custom varsity jackets and chrome patch beanies. Sizes S–5XL, always.";
  const price = category ? category.price : null;
  const sizesLabel =
    category && category.slug === "beanies" ? "One Size" : "Sizes S–5XL";

  return (
    <>
      <section className="border-b border-line">
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10">
          <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.18em] text-zinc-500"
            >
              <Link to="/" className="transition hover:text-zinc-200">
                Home
              </Link>
              <span className="text-zinc-700">/</span>
              <span className="text-zinc-300">{label}</span>
            </nav>

            <div className="mt-5 flex flex-col gap-5 lg:mt-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
              <div className="lg:max-w-2xl">
                <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.3em] text-cobalt">
                  <span className="h-px w-6 bg-cobalt/50" />
                  Collection
                </p>
                <h1 className="mt-2 font-display text-[40px] font-bold uppercase leading-[0.92] tracking-[0.01em] text-white sm:text-6xl lg:text-7xl">
                  {label}
                </h1>
              </div>

              <div className="lg:w-full lg:max-w-sm lg:border-l lg:border-line lg:pb-1.5 lg:pl-10 lg:text-right">
                <p className="max-w-sm text-sm leading-relaxed text-zinc-400 lg:ml-auto">
                  {blurb}
                </p>
                <p className="mt-4 flex flex-wrap items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-zinc-400 lg:justify-end">
                  {price !== null && (
                    <span className="rounded-full border border-line bg-charcoal px-2.5 py-1 text-gold">
                      ${price}
                    </span>
                  )}
                  <span className="rounded-full border border-line bg-charcoal px-2.5 py-1">
                    {sizesLabel}
                  </span>
                  <span className="rounded-full border border-line bg-charcoal px-2.5 py-1">
                    {items.length} {items.length === 1 ? "style" : "styles"}
                  </span>
                </p>
              </div>
            </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
        <CategoryTabs active={category ? category.slug : "all"} />

        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-line bg-charcoal/50 p-5 text-center sm:p-7">
          <p className="font-display text-base uppercase tracking-[0.08em] text-white sm:text-lg">
            Any 2 tees for $35
          </p>
          <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-zinc-400">
            Add two tees to your bag and the $5 bundle discount applies itself.
            Sizes S–5XL. Free shipping over $75.
          </p>
          <Link
            to="/"
            className="mt-4 inline-flex items-center justify-center rounded-lg bg-royal px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white transition hover:bg-cobalt"
          >
            Build your bundle
          </Link>
        </div>
      </section>
    </>
  );
}
