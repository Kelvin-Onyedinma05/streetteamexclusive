import { useState, type FormEvent } from "react";
import { CheckIcon, SparkIcon } from "./Icons";

const VIP_KEY = "ste.vip.joined";
const WELCOME_CODE = "STE10";

function hasJoined(): boolean {
  try {
    return window.localStorage.getItem(VIP_KEY) === "1";
  } catch {
    return false;
  }
}

export default function VipSignup({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(hasJoined);
  const [error, setError] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError("Drop a real email so we can send the code.");
      return;
    }

    setError("");
    setJoined(true);

    try {
      window.localStorage.setItem(VIP_KEY, "1");
    } catch {
      /* storage unavailable */
    }
  };

  if (joined) {
    return (
      <div
        className={`rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-4 ${
          compact ? "" : "sm:p-5"
        }`}
      >
        <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-400">
          <CheckIcon className="h-3.5 w-3.5" />
          You&apos;re on the list
        </p>
        <p className="mt-2 text-xs leading-relaxed text-zinc-300">
          Your welcome code is{" "}
          <span className="rounded border border-gold/40 bg-gold/10 px-1.5 py-0.5 font-display text-sm tracking-[0.12em] text-gold">
            {WELCOME_CODE}
          </span>{" "}
          — 10% off your first order. Check your email for drop alerts.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={compact ? "" : "sm:max-w-md"}>
      <label htmlFor={compact ? "vip-email-footer" : "vip-email"} className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id={compact ? "vip-email-footer" : "vip-email"}
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) setError("");
          }}
          placeholder="you@email.com"
          aria-invalid={Boolean(error)}
          className={`w-full rounded-lg border bg-obsidian px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none ${
            error ? "border-red-500/60" : "border-line focus:border-cobalt"
          }`}
        />
        <button
          type="submit"
          className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-royal px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white transition hover:bg-cobalt"
        >
          <SparkIcon className="h-3.5 w-3.5" />
          Get 10% Off
        </button>
      </div>
      {error ? (
        <p className="mt-2 text-[11px] text-red-400">{error}</p>
      ) : (
        <p className="mt-2 text-[11px] text-zinc-500">
          Early drop access, restock alerts and a one-time 10% welcome code.
        </p>
      )}
    </form>
  );
}
