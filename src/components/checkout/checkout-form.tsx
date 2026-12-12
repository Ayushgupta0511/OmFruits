"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { site } from "@/config/site";
import { clearCart, setQty, useCart } from "@/lib/cart";
import {
  addDays,
  anySlotOpen,
  dateInRange,
  dateLabel,
  isoDate,
  slotOpen,
} from "@/lib/delivery";
import {
  buildOrder,
  cooldownLeft,
  customerStore,
  orderHistory,
  buildWhatsAppMessage,
  orderWhatsAppLink,
  rememberOrder,
  sendToSheet,
  type Customer,
  type Order,
  type Payment,
} from "@/lib/orders";
import { formatPrice, formatRange } from "@/lib/products";
import { dismissPlaced, pickRecentOrder, placedDismissedAt } from "@/lib/placed";
import { useHydrated } from "@/lib/store";
import { DeliveryProgress } from "../delivery-progress";
import { FruitArt } from "../fruit-art";
import { ArrowRight, Check, Close, Pin, WhatsApp } from "../icons";
import { QtyStepper } from "../qty-stepper";
import { Choice, Field, Section, TextArea } from "./fields";
import { OrderPlaced } from "./order-placed";
import { ProductPhoto } from "../product-photo";
import { isTouchDevice, whatsappOpenLink } from "@/lib/whatsapp-open";

type Errors = Partial<Record<string, string>>;
type DateChoice = "today" | "tomorrow" | "pick";
type LocState = { status: "idle" | "loading" | "error"; message?: string } | { status: "done"; url: string };

/** Accepts 98765 43210, +91 98765 43210, 098765 43210. */
export function normalisePhone(raw: string) {
  let digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}

export function CheckoutPage() {
  const hydrated = useHydrated();
  // The page reads the clock and saved details, so it renders on the client only.
  return hydrated ? <CheckoutBody /> : <CheckoutShell skeleton />;
}

function CheckoutShell({
  skeleton,
  children,
}: {
  skeleton?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <>
      <header className="mb-10">
        <p className="font-hand text-3xl text-leaf">nearly there</p>
        <h1 className="font-display text-[clamp(3rem,8vw,6rem)] leading-[0.9] tracking-[-0.03em]">
          Check<span className="wonk italic text-mango">out</span>
        </h1>
      </header>
      {skeleton ? <CheckoutSkeleton /> : children}
    </>
  );
}

function CheckoutBody() {
  const { lines } = useCart();
  const orders = orderHistory.useValue();
  const dismissedAt = placedDismissedAt.useValue();
  const [mountedAt] = useState(() => Date.now());
  const [placed, setPlaced] = useState<Order | null>(null);

  // A new basket makes any earlier confirmation stale.
  if (placed && lines.length > 0) setPlaced(null);

  // Back from WhatsApp on a phone: show the confirmation again.
  const recent =
    lines.length === 0 ? pickRecentOrder(orders, dismissedAt, mountedAt) : null;
  const confirmed = lines.length === 0 ? (placed ?? recent) : null;

  if (confirmed)
    return (
      <OrderPlaced
        order={confirmed}
        onDone={() => {
          setPlaced(null);
          dismissPlaced();
        }}
      />
    );

  return (
    <CheckoutShell>
      <CheckoutForm initial={customerStore.read()} onPlaced={setPlaced} />
    </CheckoutShell>
  );
}

function CheckoutSkeleton() {
  return (
    <div className="grid animate-pulse gap-8 lg:grid-cols-12">
      <div className="h-[36rem] rounded-[2rem] bg-ink/5 lg:col-span-7" />
      <div className="h-96 rounded-[2rem] bg-ink/5 lg:col-span-5" />
    </div>
  );
}

function CheckoutForm({
  initial,
  onPlaced,
}: {
  initial: Customer;
  onPlaced: (order: Order) => void;
}) {
  const cart = useCart();
  const { lines, subtotal, subtotalMax, delivery, total, totalMax, toMinimum, count } = cart;

  const [now, setNow] = useState(() => new Date());
  const todayIso = isoDate(now);
  const tomorrowIso = isoDate(addDays(now, 1));
  const todayOpen = anySlotOpen(todayIso, now);

  const [customer, setCustomer] = useState<Customer>(initial);
  const [dateChoice, setDateChoice] = useState<DateChoice>(todayOpen ? "today" : "tomorrow");
  const [pickedDate, setPickedDate] = useState(isoDate(addDays(now, 2)));
  const [slotId, setSlotId] = useState<string>("");
  const [payment, setPayment] = useState<Payment>("upi");
  const [note, setNote] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [loc, setLoc] = useState<LocState>({ status: "idle" });
  const [errors, setErrors] = useState<Errors>({});
  const [banner, setBanner] = useState<string | null>(null);
  const sending = useRef(false);

  const deliveryIso =
    dateChoice === "today" ? todayIso : dateChoice === "tomorrow" ? tomorrowIso : pickedDate;
  const slot = site.slots.find((s) => s.id === slotId);
  const slotStillOpen = slot ? slotOpen(slot, deliveryIso, now) : false;

  const update = (key: keyof Customer) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = key === "pincode" ? e.target.value.replace(/\D/g, "").slice(0, 6) : e.target.value;
    setCustomer((c) => ({ ...c, [key]: value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const addMyLocation = () => {
    if (!("geolocation" in navigator)) {
      setLoc({ status: "error", message: "Your browser can't share location. Add a landmark instead." });
      return;
    }
    setLoc({ status: "loading" });
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setLoc({
          status: "done",
          url: `https://maps.google.com/?q=${latitude.toFixed(6)},${longitude.toFixed(6)}`,
        });
      },
      () => setLoc({ status: "error", message: "Couldn't get your location. A landmark works just as well." }),
      { enableHighAccuracy: true, timeout: 12000 },
    );
  };

  function validate(at: Date): Errors {
    const e: Errors = {};
    const c = customer;
    if (c.name.trim().length < 2) e.name = "Please tell us your name.";
    if (!/^[6-9]\d{9}$/.test(normalisePhone(c.phone)))
      e.phone = "Enter a 10-digit mobile number.";
    // Address is optional: customers can send it by voice message on WhatsApp.
    if (c.pincode) {
      if (!/^\d{6}$/.test(c.pincode)) e.pincode = "A pincode has 6 digits.";
    }
    if (!dateInRange(deliveryIso, at)) e.date = `Pick a date within the next ${site.maxAdvanceDays} days.`;
    if (!slot) e.slot = "Choose a delivery slot.";
    else if (!slotOpen(slot, deliveryIso, at)) e.slot = "That slot has closed for today. Pick another.";
    return e;
  }

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBanner(null);
    const at = new Date();
    setNow(at);

    if (lines.length === 0) return setBanner("Your basket is empty.");
    if (toMinimum > 0)
      return setBanner(`Minimum order is ${formatPrice(site.minOrder)}. Add ${formatPrice(toMinimum)} more.`);

    const found = validate(at);
    setErrors(found);
    const firstBad = Object.keys(found)[0];
    if (firstBad) {
      const el = e.currentTarget.querySelector<HTMLElement>(`[name="${firstBad}"]:not([disabled])`);
      el?.focus();
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const wait = cooldownLeft();
    if (wait > 0) return setBanner(`You just placed an order. Please wait ${wait}s before sending another.`);

    const order = buildOrder({
      customer: {
        ...customer,
        name: customer.name.trim(),
        phone: `+91 ${normalisePhone(customer.phone)}`,
      },
      location: loc.status === "done" ? loc.url : null,
      deliveryDate: deliveryIso,
      deliveryDateLabel: dateLabel(deliveryIso, at),
      slot: `${slot!.label} ${slot!.time}`,
      payment,
      note,
      lines,
      totals: cart,
    });

    // Bots fill hidden fields. Pretend it worked, but send nothing.
    if (honeypot) return onPlaced(order);

    if (sending.current) return;
    sending.current = true;

    // Phones open the WhatsApp app in the same tab. A new tab is unreliable in
    // in-app browsers and leaves a blank tab behind. Computers open a new tab.
    let sameTab = isTouchDevice();
    const url = sameTab ? whatsappOpenLink(buildWhatsAppMessage(order)) : orderWhatsAppLink(order);
    if (!sameTab) {
      // Must happen inside the click, or popup blockers stop it.
      sameTab = !window.open(url, "_blank");
    }

    // Save everything before we leave this page.
    sendToSheet(order, honeypot);
    rememberOrder(order);
    clearCart();
    onPlaced(order);
    window.scrollTo({ top: 0 });
    if (sameTab) window.location.assign(url);
    window.setTimeout(() => {
      sending.current = false;
    }, 1500);
  };

  if (lines.length === 0) {
    return (
      <div className="flex flex-col items-center py-24 text-center">
        <FruitArt kind="watermelon" className="w-32" />
        <h2 className="mt-6 font-display text-4xl">Your basket is empty</h2>
        <p className="mt-2 text-ink-soft">Add some fruit first, then come back here.</p>
        <Link href="/shop" className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-paper hover:bg-leaf">
          Go to the market <ArrowRight className="size-4" />
        </Link>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} className="grid items-start gap-8 pb-24 lg:grid-cols-12 lg:pb-0">
      <div className="min-w-0 space-y-6 lg:col-span-7">
        <Section n="01" title="Who's it for?">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" name="name" autoComplete="name" autoCapitalize="words" enterKeyHint="next" value={customer.name} onChange={update("name")} error={errors.name} placeholder="Rahul Sharma" />
            <Field label="Mobile number" name="phone" type="tel" inputMode="tel" enterKeyHint="next" autoComplete="tel-national" value={customer.phone} onChange={update("phone")} error={errors.phone} placeholder="98765 43210" />
          </div>
        </Section>

        <Section
          n="02"
          title="Where to?"
          aside={
            loc.status === "done" ? (
              <span className="flex items-center gap-1.5 rounded-full bg-mint px-3 py-1.5 text-sm text-leaf">
                <Check className="size-4" /> Location added
                <button type="button" onClick={() => setLoc({ status: "idle" })} aria-label="Remove location" className="ml-1">
                  <Close className="size-3.5" />
                </button>
              </span>
            ) : (
              <button
                type="button"
                onClick={addMyLocation}
                disabled={loc.status === "loading"}
                className="flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-line px-3.5 text-sm transition hover:border-ink disabled:opacity-60"
              >
                <Pin className="size-4 text-mango" />
                {loc.status === "loading" ? "Finding you…" : "Use my location"}
              </button>
            )
          }
        >
          <p className="-mt-2 mb-5 rounded-2xl bg-butter/40 px-4 py-3 text-sm leading-relaxed">
            <strong className="font-semibold">Address is optional.</strong> If typing is
            difficult, skip this part and send your address or location as a voice message
            on WhatsApp after you tap send.
          </p>
          {loc.status === "error" && <p className="-mt-3 mb-4 text-sm text-berry">{loc.message}</p>}
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="House / flat no." name="house" optional autoComplete="address-line1" value={customer.house} onChange={update("house")} placeholder="Flat 12, Building name" />
            <Field label="Street / society" name="street" optional autoComplete="address-line2" value={customer.street} onChange={update("street")} placeholder="Road or society name" />
            <Field label="Area / colony" name="area" optional autoComplete="address-level3" value={customer.area} onChange={update("area")} placeholder="Vile Parle East" />
            <Field label="Landmark" name="landmark" optional value={customer.landmark} onChange={update("landmark")} placeholder="Opposite SBI ATM" />
            <Field label="Pincode" name="pincode" optional inputMode="numeric" autoComplete="postal-code" value={customer.pincode} onChange={update("pincode")} error={errors.pincode} placeholder="400057" className="sm:col-span-2 sm:max-w-[50%]" />
          </div>
        </Section>

        <Section n="03" title="When should we come?">
          <p className="mb-3 text-sm font-medium">Delivery day</p>
          <div className="grid grid-cols-3 gap-3" role="radiogroup" aria-label="Delivery day">
            <Choice name="date" value="today" checked={dateChoice === "today"} onChange={(v) => setDateChoice(v as DateChoice)} disabled={!todayOpen} title="Today" detail={todayOpen ? now.toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "Closed"} />
            <Choice name="date" value="tomorrow" checked={dateChoice === "tomorrow"} onChange={(v) => setDateChoice(v as DateChoice)} title="Tomorrow" detail={addDays(now, 1).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} />
            <Choice name="date" value="pick" checked={dateChoice === "pick"} onChange={(v) => setDateChoice(v as DateChoice)} title="Pick a day" detail="Up to a week" />
          </div>
          {dateChoice === "pick" && (
            <Field
              className="mt-4 max-w-xs"
              label="Choose a date"
              name="date"
              type="date"
              min={isoDate(addDays(now, 2))}
              max={isoDate(addDays(now, site.maxAdvanceDays))}
              value={pickedDate}
              onChange={(e) => setPickedDate(e.target.value)}
              error={errors.date}
            />
          )}
          {dateChoice !== "pick" && errors.date && <p className="mt-2 text-sm text-berry">{errors.date}</p>}

          <p className="mb-3 mt-7 text-sm font-medium">Time slot</p>
          <div className="grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Time slot">
            {site.slots.map((s) => {
              const open = slotOpen(s, deliveryIso, now);
              return (
                <Choice
                  key={s.id}
                  name="slot"
                  value={s.id}
                  checked={slotId === s.id && open}
                  onChange={(v) => {
                    setSlotId(v);
                    setErrors((er) => ({ ...er, slot: undefined }));
                  }}
                  disabled={!open}
                  title={s.label}
                  detail={open ? s.time : `${s.time} · closed`}
                />
              );
            })}
          </div>
          {errors.slot && <p className="mt-2 text-sm text-berry">{errors.slot}</p>}
          {slot && !slotStillOpen && !errors.slot && (
            <p className="mt-2 text-sm text-berry">That slot isn&rsquo;t available on this day. Please pick another.</p>
          )}
        </Section>

        <Section n="04" title="How will you pay?">
          <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Payment">
            <Choice name="payment" value="upi" checked={payment === "upi"} onChange={(v) => setPayment(v as Payment)} title="UPI on delivery" detail="GPay, PhonePe, Paytm" />
            <Choice name="payment" value="cod" checked={payment === "cod"} onChange={(v) => setPayment(v as Payment)} title="Cash on delivery" detail="Keep change handy" />
          </div>
        </Section>

        <Section n="05" title="Anything else?">
          <TextArea label="Note for us" name="note" maxLength={300} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Ripe mangoes please, call before you come…" />
        </Section>

        {/* Honeypot: hidden from people, irresistible to bots. */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Website
            <input tabIndex={-1} autoComplete="off" name="website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
          </label>
        </div>
      </div>

      {/* Summary */}
      <aside className="min-w-0 lg:sticky lg:top-24 lg:col-span-5">
        <div className="overflow-hidden rounded-[2rem] bg-ink text-paper">
          <div className="p-6 sm:p-8">
            <div className="flex items-baseline justify-between">
              <h2 className="font-display text-3xl">Your order</h2>
              <span className="text-sm text-paper/60">{count} item{count > 1 ? "s" : ""}</span>
            </div>
            <ul className="mt-6 space-y-4">
              {lines.map((l) => (
                <li key={l.key} className="flex items-center gap-4">
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-xl" style={{ background: l.product.tint }}>
                    <ProductPhoto
                      product={l.product}
                      sizes="56px"
                      quality={60}
                      imgClassName="object-cover"
                      wrapClassName="absolute inset-0 grid place-items-center"
                      artClassName="w-3/5"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate">{l.product.name}</p>
                    <p className="text-sm text-paper/60">{l.option.label} · {formatRange(l.option.price, l.option.priceMax)}</p>
                  </div>
                  <div className="text-ink">
                    <QtyStepper size="sm" qty={l.qty} label={`${l.product.name} ${l.option.label}`} onChange={(q) => setQty(l.productId, l.optionId, q)} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-paper/[0.06] p-6 sm:p-8">
            <DeliveryProgress subtotal={subtotal} tone="dark" />
            <dl className="mt-6 space-y-2">
              <div className="flex justify-between text-paper/75"><dt>Subtotal</dt><dd className="tabular-nums">{formatRange(subtotal, subtotalMax)}</dd></div>
              <div className="flex justify-between text-paper/75"><dt>Delivery</dt><dd className="tabular-nums">{delivery === 0 ? "Free" : formatPrice(delivery)}</dd></div>
              <div className="flex justify-between border-t border-paper/15 pt-3 font-display text-3xl"><dt>{totalMax > total ? "Estimate" : "Total"}</dt><dd className="tabular-nums">{formatRange(total, totalMax)}</dd></div>
            </dl>

            {banner && (
              <p role="alert" className="mt-5 rounded-2xl bg-berry/90 px-4 py-3 text-sm">
                {banner}
              </p>
            )}
            {toMinimum > 0 && !banner && (
              <p className="mt-5 rounded-2xl bg-butter/90 px-4 py-3 text-sm text-ink">
                Minimum order is {formatPrice(site.minOrder)}. Add {formatPrice(toMinimum)} more.
              </p>
            )}

            <button
              type="submit"
              disabled={toMinimum > 0}
              className="group mt-6 flex w-full items-center justify-between rounded-full bg-[#1f8f4e] py-2 pl-6 pr-2 text-lg transition hover:bg-[#177540] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span className="flex items-center gap-2.5">
                <WhatsApp className="size-6" /> Send order on WhatsApp
              </span>
              <span className="grid size-11 place-items-center rounded-full bg-white/15 transition group-hover:translate-x-1">
                <ArrowRight />
              </span>
            </button>
            <p className="mt-4 text-xs leading-relaxed text-paper/55">
              We&rsquo;ll confirm the final price and timing on WhatsApp before packing. Your
              details are used only for delivery and saved on this device to make your next
              order faster. <Link href="/privacy" className="underline underline-offset-2">Privacy</Link>
            </p>
          </div>
        </div>
      </aside>

      {/* Phones: always-visible total and send button */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-3">
          <div className="shrink-0 leading-tight">
            <p className="text-xs text-ink-soft">{totalMax > total ? "Estimate" : "Total"}</p>
            <p className="font-display text-xl tabular-nums">{formatRange(total, totalMax)}</p>
          </div>
          <button
            type="submit"
            disabled={toMinimum > 0}
            className="flex h-14 min-w-0 flex-1 items-center justify-center gap-2.5 rounded-full bg-[#1f8f4e] text-lg text-white transition active:bg-[#177540] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <WhatsApp className="size-6 shrink-0" /> Send on WhatsApp
          </button>
        </div>
      </div>
    </form>
  );
}
