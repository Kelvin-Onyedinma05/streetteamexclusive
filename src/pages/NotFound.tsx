import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-20 text-center sm:py-28">
      <p className="font-display text-6xl font-bold uppercase tracking-[0.06em] text-cobalt">
        404
      </p>
      <h1 className="mt-3 font-display text-2xl font-bold uppercase tracking-[0.04em] text-white sm:text-3xl">
        Wrong side of the city
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-zinc-400">
        This page isn&apos;t part of the drop. Head back to the catalog and find
        your fit.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-lg bg-royal px-5 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-cobalt"
      >
        Back to the store
      </Link>
    </div>
  );
}
