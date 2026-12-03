import { Link } from "react-router-dom";

const TABS = [
  { key: "all", label: "All", price: null as number | null, to: "/shop" },
  { key: "tees", label: "Tees", price: 20, to: "/collections/tees" },
  { key: "hoodies", label: "Hoodies", price: 45, to: "/collections/hoodies" },
  { key: "jackets", label: "Jackets", price: 85, to: "/collections/jackets" },
  { key: "beanies", label: "Beanies", price: 20, to: "/collections/beanies" },
];

type Props = {
  active: string;
  onSelect?: (key: string) => void;
};

export default function CategoryTabs({ active, onSelect }: Props) {
  return (
    <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:px-0">
      {TABS.map((tab) => {
        const isActive = tab.key === active;
        const className = `shrink-0 rounded-full border px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.14em] transition ${
          isActive
            ? "border-cobalt/60 bg-cobalt/15 text-cobalt"
            : "border-line bg-charcoal text-zinc-400 hover:border-white/25 hover:text-zinc-100"
        }`;

        const content = (
          <>
            {tab.label}
            {tab.price !== null && (
              <span className={isActive ? "text-cobalt/70" : "text-zinc-600"}>
                {" "}
                · ${tab.price}
              </span>
            )}
          </>
        );

        if (onSelect) {
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => onSelect(tab.key)}
              aria-pressed={isActive}
              className={className}
            >
              {content}
            </button>
          );
        }

        return (
          <Link
            key={tab.key}
            to={tab.to}
            aria-current={isActive ? "page" : undefined}
            className={className}
          >
            {content}
          </Link>
        );
      })}
    </div>
  );
}
