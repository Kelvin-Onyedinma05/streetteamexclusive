import {
  useState,
  type ChangeEvent,
  type FormEvent,
  type InputHTMLAttributes,
} from "react";
import { Link } from "react-router-dom";
import { productById } from "../data/products";
import { money, roundMoney } from "../lib/format";
import { imageWidth } from "../lib/images";
import {
  FLAT_SHIPPING,
  FREE_SHIPPING_THRESHOLD,
  useStore,
  type CartLine,
} from "../store/StoreContext";
import {
  ArrowRightIcon,
  CheckIcon,
  LockIcon,
  ShieldIcon,
  TruckIcon,
} from "../components/Icons";

type Method = "card" | "apple" | "cashapp" | "zelle";
type Delivery = "standard" | "express";

type Form = {
  email: string;
  first: string;
  last: string;
  address: string;
  apt: string;
  city: string;
  state: string;
  zip: string;
  card: string;
  exp: string;
  cvc: string;
};

type PlacedOrder = {
  id: string;
  email: string;
  items: CartLine[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  delivery: Delivery;
};

const EMPTY_FORM: Form = {
  email: "",
  first: "",
  last: "",
  address: "",
  apt: "",
  city: "",
  state: "",
  zip: "",
  card: "",
  exp: "",
  cvc: "",
};

const TAX_RATE = 0.0825;
const EXPRESS_SHIPPING = 14.95;

const EXPRESS_METHODS: { id: Method; label: string }[] = [
  { id: "apple", label: "Apple Pay" },
  { id: "cashapp", label: "Cash App" },
  { id: "zelle", label: "Zelle" },
];

type FieldProps = {
  label: string;
  error?: string;
  className?: string;
} & InputHTMLAttributes<HTMLInputElement>;

function Field({ label, error, className = "", ...inputProps }: FieldProps) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-[9px] font-bold uppercase tracking-[0.16em] text-zinc-400">
        {label}
      </span>
      <input
        {...inputProps}
        aria-invalid={Boolean(error)}
        className={`w-full rounded-lg border bg-obsidian px-3 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none ${
          error ? "border-red-500/60" : "border-line focus:border-cobalt"
        }`}
      />
      {error && <span className="mt-1 block text-[11px] text-red-400">{error}</span>}
    </label>
  );
}

export default function Checkout() {
  const {
    lines,
    subtotal,
    bundleSavings,
    discountedSubtotal,
    clearCart,
  } = useStore();

  const [form, setForm] = useState<Form>(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [method, setMethod] = useState<Method>("card");
  const [delivery, setDelivery] = useState<Delivery>("standard");
  const [placed, setPlaced] = useState<PlacedOrder | null>(null);

  const standardShipping =
    discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
  const shippingCost = delivery === "express" ? EXPRESS_SHIPPING : standardShipping;
  const tax = roundMoney(discountedSubtotal * TAX_RATE);
  const total = roundMoney(discountedSubtotal + shippingCost + tax);

  const update =
    (key: keyof Form) => (event: ChangeEvent<HTMLInputElement>) => {
      const { value } = event.target;
      setForm((current) => ({ ...current, [key]: value }));
      setErrors((current) => {
        if (!current[key]) return current;
        const next = { ...current };
        delete next[key];
        return next;
      });
    };

  const onPlaceOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: Record<string, string> = {};

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!form.first.trim()) nextErrors.first = "First name is required.";
    if (!form.last.trim()) nextErrors.last = "Last name is required.";
    if (!form.address.trim()) nextErrors.address = "Street address is required.";
    if (!form.city.trim()) nextErrors.city = "City is required.";
    if (!form.state.trim()) nextErrors.state = "State is required.";
    if (!/^\d{5}$/.test(form.zip.trim())) nextErrors.zip = "Enter a 5-digit ZIP.";

    if (method === "card") {
      if (form.card.replace(/\s/g, "").length < 12) {
        nextErrors.card = "Enter a demo card number (12+ digits).";
      }
      if (!/^\d{2}\s*\/\s*\d{2}$/.test(form.exp.trim())) {
        nextErrors.exp = "Use MM/YY.";
      }
      if (!/^\d{3,4}$/.test(form.cvc.trim())) {
        nextErrors.cvc = "3–4 digits.";
      }
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setPlaced({
      id: `STE-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      email: form.email.trim(),
      items: lines,
      subtotal,
      discount: bundleSavings,
      shipping: shippingCost,
      tax,
      total,
      delivery,
    });
    clearCart();
    window.scrollTo(0, 0);
  };

  if (placed) {
    const deliveryLabel =
      placed.delivery === "express" ? "Express (1–2 days)" : "Standard (3–5 days)";

    return (
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-16">
        <div className="rounded-2xl border border-line bg-charcoal p-6 text-center sm:p-9">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
            <CheckIcon className="h-7 w-7" />
          </span>
          <p className="mt-5 text-[9px] font-bold uppercase tracking-[0.3em] text-cobalt">
            Order confirmed
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold uppercase tracking-[0.02em] text-white sm:text-3xl">
            You&apos;re in the team
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            Order{" "}
            <span className="font-display text-gold">{placed.id}</span> — a receipt
            is on its way to {placed.email}.
          </p>

          <div className="mt-6 rounded-xl border border-line bg-obsidian/60 p-4 text-left">
            <ul className="space-y-3">
              {placed.items.map((line) => {
                const product = productById(line.productId);
                if (!product) return null;

                return (
                  <li key={line.key} className="flex items-center gap-3">
                    <img
                      src={imageWidth(product.image, 540)}
                      alt={product.name}
                      className="h-14 w-11 rounded-md object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-semibold uppercase tracking-[0.06em] text-zinc-200">
                        {product.name}
                      </p>
                      <p className="text-[10px] uppercase tracking-[0.1em] text-zinc-500">
                        {line.color} · {line.size} · Qty {line.qty}
                      </p>
                    </div>
                    <span className="font-display text-sm text-white">
                      {money(product.price * line.qty)}
                    </span>
                  </li>
                );
              })}
            </ul>

            <dl className="mt-4 space-y-1.5 border-t border-line pt-3 text-xs">
              <div className="flex justify-between text-zinc-400">
                <dt>Subtotal</dt>
                <dd>{money(placed.subtotal)}</dd>
              </div>
              {placed.discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <dt>Bundle savings</dt>
                  <dd>−{money(placed.discount)}</dd>
                </div>
              )}
              <div className="flex justify-between text-zinc-400">
                <dt>{deliveryLabel}</dt>
                <dd>{placed.shipping === 0 ? "Free" : money(placed.shipping)}</dd>
              </div>
              <div className="flex justify-between text-zinc-400">
                <dt>Estimated tax</dt>
                <dd>{money(placed.tax)}</dd>
              </div>
              <div className="flex justify-between border-t border-line pt-2 text-sm font-semibold text-white">
                <dt className="uppercase tracking-[0.1em]">Total</dt>
                <dd className="font-display text-base">{money(placed.total)}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <Link
              to="/"
              className="flex items-center justify-center gap-2 rounded-lg bg-royal px-5 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-cobalt"
            >
              Keep shopping
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/wishlist"
              className="flex items-center justify-center rounded-lg border border-line px-5 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-300 transition hover:border-white/30 hover:text-white"
            >
              View saved
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-20 text-center sm:py-28">
        <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-cobalt">
          Checkout
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold uppercase tracking-[0.02em] text-white">
          Your bag is empty
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          Add a tee or two — any 2 tees for $35, free shipping over $75.
        </p>
        <Link
          to="/"
          className="mt-6 rounded-lg bg-royal px-5 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-cobalt"
        >
          Shop the drop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pt-9">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-cobalt">
            Secure checkout
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold uppercase tracking-[0.02em] text-white sm:text-4xl">
            Checkout
          </h1>
        </div>
        <Link
          to="/"
          className="text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-400 transition hover:text-white"
        >
          Continue shopping
        </Link>
      </div>

      <p className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-line bg-charcoal px-2.5 py-1 text-[8px] font-bold uppercase tracking-[0.14em] text-zinc-400">
        <LockIcon className="h-3 w-3 text-gold" />
        Demo store · no payment is processed
      </p>

      <form
        onSubmit={onPlaceOrder}
        className="mt-6 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start"
      >
        <div className="space-y-7">
          <section>
            <h2 className="text-[10px] font-bold uppercase tracking-[0.22em] text-white">
              1 · Contact
            </h2>
            <div className="mt-3">
              <Field
                label="Email"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@email.com"
                value={form.email}
                onChange={update("email")}
                error={errors.email}
              />
            </div>
            <p className="mt-2 text-[11px] text-zinc-500">
              Order updates and VIP drop list access only.
            </p>
          </section>

          <section>
            <h2 className="text-[10px] font-bold uppercase tracking-[0.22em] text-white">
              2 · Shipping address
            </h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <Field
                label="First name"
                name="firstName"
                autoComplete="given-name"
                placeholder="Solo"
                value={form.first}
                onChange={update("first")}
                error={errors.first}
              />
              <Field
                label="Last name"
                name="lastName"
                autoComplete="family-name"
                placeholder="General"
                value={form.last}
                onChange={update("last")}
                error={errors.last}
              />
              <Field
                label="Street address"
                name="address"
                autoComplete="address-line1"
                placeholder="123 Fremont St"
                value={form.address}
                onChange={update("address")}
                error={errors.address}
                className="sm:col-span-2"
              />
              <Field
                label="Apt / Unit (optional)"
                name="apt"
                autoComplete="address-line2"
                placeholder="Suite 4"
                value={form.apt}
                onChange={update("apt")}
                className="sm:col-span-2"
              />
              <Field
                label="City"
                name="city"
                autoComplete="address-level2"
                placeholder="Las Vegas"
                value={form.city}
                onChange={update("city")}
                error={errors.city}
              />
              <div className="grid grid-cols-2 gap-3">
                <Field
                  label="State"
                  name="state"
                  autoComplete="address-level1"
                  placeholder="NV"
                  maxLength={2}
                  value={form.state}
                  onChange={update("state")}
                  error={errors.state}
                />
                <Field
                  label="ZIP"
                  name="zip"
                  autoComplete="postal-code"
                  inputMode="numeric"
                  placeholder="89101"
                  maxLength={5}
                  value={form.zip}
                  onChange={update("zip")}
                  error={errors.zip}
                />
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-[10px] font-bold uppercase tracking-[0.22em] text-white">
              3 · Delivery
            </h2>
            <div className="mt-3 grid gap-2">
              <label
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 transition ${
                  delivery === "standard"
                    ? "border-cobalt/60 bg-cobalt/5"
                    : "border-line hover:border-white/20"
                }`}
              >
                <input
                  type="radio"
                  name="delivery"
                  value="standard"
                  checked={delivery === "standard"}
                  onChange={() => setDelivery("standard")}
                  className="h-3.5 w-3.5 accent-[#2563EB]"
                />
                <TruckIcon className="h-4 w-4 shrink-0 text-cobalt" />
                <span className="flex-1">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-zinc-200">
                    Standard · 3–5 days
                  </span>
                  <span className="block text-[10px] text-zinc-500">
                    Free over $75, otherwise {money(FLAT_SHIPPING)}
                  </span>
                </span>
                <span className="font-display text-sm text-white">
                  {standardShipping === 0 ? "Free" : money(standardShipping)}
                </span>
              </label>

              <label
                className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 transition ${
                  delivery === "express"
                    ? "border-cobalt/60 bg-cobalt/5"
                    : "border-line hover:border-white/20"
                }`}
              >
                <input
                  type="radio"
                  name="delivery"
                  value="express"
                  checked={delivery === "express"}
                  onChange={() => setDelivery("express")}
                  className="h-3.5 w-3.5 accent-[#2563EB]"
                />
                <TruckIcon className="h-4 w-4 shrink-0 text-gold" />
                <span className="flex-1">
                  <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-zinc-200">
                    Express · 1–2 days
                  </span>
                  <span className="block text-[10px] text-zinc-500">
                    Priority handling in the city
                  </span>
                </span>
                <span className="font-display text-sm text-white">
                  {money(EXPRESS_SHIPPING)}
                </span>
              </label>
            </div>
          </section>

          <section>
            <h2 className="text-[10px] font-bold uppercase tracking-[0.22em] text-white">
              4 · Payment
            </h2>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {EXPRESS_METHODS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setMethod(option.id)}
                  aria-pressed={method === option.id}
                  className={`rounded-lg border px-2 py-2.5 text-[9px] font-bold uppercase tracking-[0.1em] transition ${
                    method === option.id
                      ? "border-cobalt/60 bg-cobalt/10 text-white"
                      : "border-line text-zinc-400 hover:border-white/25 hover:text-zinc-200"
                  }`}
                >
                  {option.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setMethod("card")}
                aria-pressed={method === "card"}
                className={`rounded-lg border px-2 py-2.5 text-[9px] font-bold uppercase tracking-[0.1em] transition ${
                  method === "card"
                    ? "border-cobalt/60 bg-cobalt/10 text-white"
                    : "border-line text-zinc-400 hover:border-white/25 hover:text-zinc-200"
                }`}
              >
                Card
              </button>
            </div>

            {method === "card" ? (
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <Field
                  label="Card number"
                  name="cardNumber"
                  inputMode="numeric"
                  autoComplete="cc-number"
                  placeholder="4242 4242 4242 4242"
                  value={form.card}
                  onChange={update("card")}
                  error={errors.card}
                  className="sm:col-span-2"
                />
                <Field
                  label="Expiry"
                  name="expiry"
                  inputMode="numeric"
                  autoComplete="cc-exp"
                  placeholder="MM/YY"
                  maxLength={5}
                  value={form.exp}
                  onChange={update("exp")}
                  error={errors.exp}
                />
                <Field
                  label="CVC"
                  name="cvc"
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  placeholder="123"
                  maxLength={4}
                  value={form.cvc}
                  onChange={update("cvc")}
                  error={errors.cvc}
                />
              </div>
            ) : (
              <div className="mt-3 flex items-start gap-2 rounded-xl border border-line bg-charcoal/60 p-3.5">
                <ShieldIcon className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" />
                <p className="text-[11px] leading-relaxed text-zinc-400">
                  {EXPRESS_METHODS.find((item) => item.id === method)?.label} is
                  demo-only in this preview. Placing the order completes the demo
                  flow — nothing is charged.
                </p>
              </div>
            )}
          </section>
        </div>

        <aside className="rounded-2xl border border-line bg-charcoal/60 p-4 sm:p-5 lg:sticky lg:top-24">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.22em] text-white">
            Order summary
          </h2>

          <ul className="mt-3 space-y-3">
            {lines.map((line) => {
              const product = productById(line.productId);
              if (!product) return null;

              return (
                <li key={line.key} className="flex items-center gap-3">
                  <img
                    src={imageWidth(product.image, 540)}
                    alt={product.name}
                    className="h-16 w-[52px] rounded-md object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px] font-semibold uppercase tracking-[0.05em] text-zinc-200">
                      {product.name}
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.1em] text-zinc-500">
                      {line.color} · {line.size} · Qty {line.qty}
                    </p>
                  </div>
                  <span className="font-display text-sm text-white">
                    {money(product.price * line.qty)}
                  </span>
                </li>
              );
            })}
          </ul>

          <dl className="mt-4 space-y-1.5 border-t border-line pt-3 text-xs">
            <div className="flex justify-between text-zinc-400">
              <dt>Subtotal</dt>
              <dd>{money(subtotal)}</dd>
            </div>
            {bundleSavings > 0 && (
              <div className="flex justify-between text-emerald-400">
                <dt>Bundle savings</dt>
                <dd>−{money(bundleSavings)}</dd>
              </div>
            )}
            <div className="flex justify-between text-zinc-400">
              <dt>Shipping</dt>
              <dd>{shippingCost === 0 ? "Free" : money(shippingCost)}</dd>
            </div>
            <div className="flex justify-between text-zinc-400">
              <dt>Estimated tax</dt>
              <dd>{money(tax)}</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-2 text-sm font-semibold text-white">
              <dt className="uppercase tracking-[0.1em]">Total</dt>
              <dd className="font-display text-lg">{money(total)}</dd>
            </div>
          </dl>

          {bundleSavings > 0 && (
            <p className="mt-3 flex items-center gap-2 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.1em] text-emerald-400">
              <CheckIcon className="h-3 w-3" />
              2-for-$35 bundle applied
            </p>
          )}

          <button
            type="submit"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-royal px-4 py-3.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-cobalt active:scale-[0.99]"
          >
            <LockIcon className="h-4 w-4" />
            Place order — {money(total)}
          </button>

          <p className="mt-2 flex items-center justify-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
            <ShieldIcon className="h-3.5 w-3.5 text-zinc-500" />
            Demo checkout · no real charge
          </p>
        </aside>
      </form>
    </div>
  );
}
