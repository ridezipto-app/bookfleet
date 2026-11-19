import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  Clock,
  FileText,
  IndianRupee,
  Navigation2,
  Package,
  Pill,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Truck,
  UtensilsCrossed,
  Users,
} from "lucide-react";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { VEHICLES } from "@/lib/porter-data";
import heroTruck from "@/assets/hero-truck.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bookfleet — Move Anything. Anytime." },
      {
        name: "description",
        content:
          "Fast, reliable and affordable intra-city delivery for individuals and businesses. Book a delivery partner in minutes and track your order from pickup to doorstep.",
      },
      { property: "og:title", content: "Bookfleet — Move Anything. Anytime." },
      {
        property: "og:description",
        content:
          "Book a delivery partner in minutes. Bike to Mini Truck. Live tracking included.",
      },
    ],
  }),
  component: Index,
});

const VEHICLE_IMAGES: Record<string, string> = {
  bike: "/assets/bike.png",
  scooty: "/assets/scooty.png",
  auto: "/assets/auto.png",
  pickup: "/assets/pickup.png",
  minitruck: "/assets/truck.png",
};

const SERVICES = [
  {
    icon: Package,
    title: "Parcel Delivery",
    copy: "Fast local delivery for parcels and packages.",
  },
  {
    icon: UtensilsCrossed,
    title: "Food Delivery",
    copy: "Move food from restaurants and cloud kitchens.",
  },
  {
    icon: Pill,
    title: "Medicine Delivery",
    copy: "Delivery support for pharmacies and healthcare.",
  },
  {
    icon: FileText,
    title: "Document Delivery",
    copy: "Fast and secure movement of important documents.",
  },
  {
    icon: ShoppingBag,
    title: "Grocery & Essentials",
    copy: "Local movement of groceries and daily essentials.",
  },
  {
    icon: Building2,
    title: "Business Delivery",
    copy: "On-demand logistics for MSMEs and local businesses.",
  },
  {
    icon: Truck,
    title: "Goods Transportation",
    copy: "Move larger items using Auto, Pickup and Mini Truck.",
  },
];

const WHY_FEATURES = [
  {
    icon: ShieldCheck,
    title: "Reliable Delivery Partners",
    copy: "Verified delivery partners for every local delivery.",
  },
  {
    icon: IndianRupee,
    title: "Transparent Pricing",
    copy: "Know the estimated fare before confirming your booking.",
  },
  {
    icon: Truck,
    title: "Multiple Vehicles",
    copy: "From bikes for small parcels to mini trucks for heavy goods.",
  },
  {
    icon: Navigation2,
    title: "Live Tracking",
    copy: "Track your delivery from pickup to destination in real time.",
  },
  {
    icon: Smartphone,
    title: "Easy Booking",
    copy: "Book through the website or download the Bookfleet app.",
  },
  {
    icon: Building2,
    title: "Built for Businesses",
    copy: "Designed for individuals, MSMEs and growing local businesses.",
  },
];

function Index() {
  return (
    <div className="min-h-screen">
      <SiteHeader overlay />
      <main>
        {/* ── Hero ── */}
        <section className="relative min-h-screen overflow-hidden rounded-b-3xl">
          <img
            src={heroTruck}
            alt="Bookfleet delivery vehicle on a city street"
            width={1600}
            height={1104}
            className="absolute inset-0 size-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/65 to-ink/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />

          <div className="container-page relative grid min-h-screen items-center gap-8 pt-28 pb-10 lg:grid-cols-[1fr_440px] lg:gap-16 lg:pt-36 lg:pb-16">
            {/* Left — hero text */}
            <div className="self-center">
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-white md:text-5xl lg:text-6xl">
                Move Anything.<br />
                <span className="text-brand">Anytime.</span>
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-white/70 md:text-lg">
                Fast, reliable and affordable intra-city delivery for individuals and businesses.
                Book a delivery partner in minutes and track your order from pickup to doorstep.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/30 transition-opacity hover:opacity-90"
                >
                  Book a Delivery <ArrowRight className="size-4" />
                </Link>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  Download App
                </a>
              </div>
            </div>

            {/* Right — booking CTA card */}
            <div className="self-center text-foreground">
              <div className="rounded-2xl bg-card p-7 shadow-[0_8px_48px_-12px_rgba(0,0,0,0.35)]">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">
                  Book instantly
                </p>
                <h2 className="mt-2 text-2xl font-extrabold">Send anything, anywhere</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Choose your vehicle, enter pickup and drop, and get a live fare estimate in seconds.
                </p>
                <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                  {[
                    "Bike, Scooty, Auto, Pickup & Mini Truck",
                    "Live fare estimate before you book",
                    "Track your delivery in real time",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="size-1.5 shrink-0 rounded-full bg-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/book"
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3.5 text-sm font-bold text-white transition-opacity hover:opacity-90"
                >
                  Book a Delivery <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── Services ── */}
        <section className="container-page py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">
                Our services
              </p>
              <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">
                One Platform. Multiple Delivery Needs.
              </h2>
            </div>
            <Link to="/services" className="text-sm font-semibold text-brand hover:underline">
              View all services →
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => {
              const Icon = s.icon;
              return (
                <Link
                  key={s.title}
                  to="/services"
                  className="group rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-[var(--shadow-lift)]"
                >
                  <div className="grid size-11 place-items-center rounded-xl bg-brand/10 ring-1 ring-brand/20">
                    <Icon className="size-5 text-brand" />
                  </div>
                  <h3 className="mt-4 font-bold">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.copy}</p>
                  <span className="mt-3 inline-block text-xs font-semibold text-brand opacity-0 transition-opacity group-hover:opacity-100">
                    Learn more →
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* ── How it works ── */}
        {/* ── How it works + Fleet — shared background ── */}
        <div className="relative overflow-hidden">
          <img
            src="/assets/background.png"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 size-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-white/70" />

          {/* How it works */}
          <section className="relative py-20">
            <div className="container-page">
              <div className="text-center">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">
                  Simple process
                </p>
                <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">How it works</h2>
              </div>
              <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
                {[
                  {
                    step: "01",
                    emoji: "📍",
                    title: "Enter Pickup & Drop",
                    copy: "Tell us where your delivery starts and ends.",
                  },
                  {
                    step: "02",
                    emoji: "🚗",
                    title: "Choose Your Vehicle",
                    copy: "Select the vehicle suitable for your delivery.",
                  },
                  {
                    step: "03",
                    emoji: "₹",
                    title: "Get Fare Estimate",
                    copy: "See the estimated fare before confirming.",
                  },
                  {
                    step: "04",
                    emoji: "✅",
                    title: "Book & Pay",
                    copy: "Confirm your booking securely.",
                  },
                  {
                    step: "05",
                    emoji: "📦",
                    title: "Track Live",
                    copy: "Track your delivery until completion.",
                  },
                ].map((s) => (
                  <div key={s.step}>
                    <div className="flex items-start gap-3">
                      <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand/10 text-xl ring-1 ring-brand/20">
                        {s.emoji}
                      </div>
                      <span className="font-display text-5xl font-extrabold leading-none text-brand/10">
                        {s.step}
                      </span>
                    </div>
                    <h3 className="mt-4 font-bold">{s.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.copy}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Divider */}
          <div className="relative mx-auto max-w-[80rem] border-t border-border/40 px-5" />

          {/* Fleet */}
          <section className="relative py-20">
            <div className="container-page">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">Fleet</p>
                  <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">Choose the Right Vehicle</h2>
                </div>
                <Link to="/services" className="text-sm font-semibold text-brand hover:underline">
                  View fare table →
                </Link>
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {VEHICLES.map((v) => (
                  <Link
                    key={v.id}
                    to="/"
                    hash="book"
                    className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition-all duration-200 hover:border-brand/40 hover:shadow-[var(--shadow-card)]"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex h-14 items-center">
                        <img
                          src={VEHICLE_IMAGES[v.id] ?? "/assets/bike.png"}
                          alt={v.name}
                          className="h-12 w-auto object-contain drop-shadow-sm"
                        />
                      </div>
                      <span className="text-xs font-semibold text-brand opacity-0 transition-opacity group-hover:opacity-100">
                        Book →
                      </span>
                    </div>
                    <h3 className="mt-3 font-bold">{v.name}</h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">{v.bestFor}</p>
                    <div className="mt-3 flex flex-col gap-1.5 border-t border-border pt-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] text-muted-foreground">Capacity</span>
                        <span className="text-[10px] font-semibold">Up to {v.capacity}</span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] text-muted-foreground">Dimensions</span>
                        <span className="text-[10px] font-semibold">{v.size}</span>
                      </div>
                      <div className="flex items-center justify-between gap-2 border-t border-border pt-1.5">
                        <span className="text-[10px] text-muted-foreground">Base fare</span>
                        <span className="text-xs font-extrabold text-brand">₹{v.baseFare}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
              <p className="mt-4 text-center text-[11px] text-muted-foreground">
                * Base fares are reference prices. Final fare depends on distance. Prices subject to change without prior notice.
              </p>
            </div>
          </section>
        </div>

        {/* ── Why Bookfleet ── */}
        <section className="bg-ink py-20 text-ink-foreground">
          <div className="container-page">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">
                Why Bookfleet
              </p>
              <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">
                Why Choose Bookfleet?
              </h2>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_FEATURES.map(({ icon: Icon, title, copy }) => (
                <div
                  key={title}
                  className="flex gap-4 rounded-2xl border border-ink-foreground/10 bg-ink-foreground/5 p-5"
                >
                  <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand/20 ring-1 ring-brand/30">
                    <Icon className="size-5 text-brand" />
                  </div>
                  <div>
                    <h3 className="font-bold">{title}</h3>
                    <p className="mt-0.5 text-sm opacity-60">{copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Business section ── */}
        <section className="container-page py-20">
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-card)]">
            <div className="grid lg:grid-cols-2">
              <div className="p-10 lg:p-14">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">
                  For businesses
                </p>
                <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">
                  Powering Local Businesses with On-Demand Delivery
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  Bookfleet helps restaurants, pharmacies, retailers, D2C brands, MSMEs and local
                  businesses fulfil their deliveries without maintaining a dedicated delivery fleet.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    "On-demand delivery — no fixed schedules",
                    "Multiple vehicle options for every load",
                    "Live tracking for every delivery",
                    "Transparent pricing, no hidden charges",
                    "Scalable delivery operations",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm">
                      <div className="mt-1 size-1.5 shrink-0 rounded-full bg-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/business"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand/25 transition-opacity hover:opacity-90"
                >
                  Partner With Bookfleet <ArrowRight className="size-4" />
                </Link>
              </div>
              <div className="hidden bg-brand/5 lg:flex lg:flex-col lg:items-center lg:justify-center lg:p-14">
                <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                  {[
                    { icon: Clock, label: "On-Demand" },
                    { icon: Navigation2, label: "Live Tracking" },
                    { icon: IndianRupee, label: "Transparent" },
                    { icon: Users, label: "Scalable" },
                  ].map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-5 text-center shadow-[var(--shadow-card)]"
                    >
                      <div className="grid size-10 place-items-center rounded-xl bg-brand/10">
                        <Icon className="size-5 text-brand" />
                      </div>
                      <p className="text-xs font-bold">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Delivery partner CTA ── */}
        <section className="bg-muted/40 py-16">
          <div className="container-page grid items-center gap-8 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">
                Delivery partners
              </p>
              <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">
                Become a Bookfleet Delivery Partner
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Turn your bike, scooty, auto, pickup or mini truck into an earning opportunity
                with Bookfleet. Flexible working, order opportunities, and digital onboarding.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/partner"
                  className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand/25 transition-opacity hover:opacity-90"
                >
                  Join as a Delivery Partner <ArrowRight className="size-4" />
                </Link>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-bold transition-colors hover:bg-muted"
                >
                  Download Partner App
                </a>
              </div>
            </div>
            <div className="hidden gap-4 lg:grid lg:grid-cols-3">
              {[
                { icon: Clock, label: "Flexible Working" },
                { icon: IndianRupee, label: "Earnings Tracking" },
                { icon: Smartphone, label: "Digital Onboarding" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-5 text-center shadow-[var(--shadow-card)]"
                >
                  <div className="grid size-10 place-items-center rounded-xl bg-brand/10">
                    <Icon className="size-5 text-brand" />
                  </div>
                  <p className="text-xs font-bold">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── App download ── */}
        <section className="bg-ink text-ink-foreground">
          <div className="container-page grid items-center gap-10 py-20 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">
                Mobile app
              </p>
              <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">Prefer the App?</h2>
              <p className="mt-3 max-w-md text-base opacity-65">
                Get the complete Bookfleet experience with easier booking, live tracking and
                order management on your phone.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <AppStoreLink />
                <PlayStoreLink />
              </div>
            </div>
            <div className="hidden gap-3 lg:flex">
              <div className="flex h-64 w-32 flex-col overflow-hidden rounded-3xl border border-ink-foreground/10 bg-ink-foreground/5 shadow-2xl">
                <div className="h-1.5 w-full bg-brand/50" />
                <div className="flex-1 space-y-2 p-3">
                  <div className="h-3 w-3/4 rounded bg-ink-foreground/10" />
                  <div className="h-3 w-1/2 rounded bg-ink-foreground/10" />
                  <div className="mt-3 h-16 rounded-xl bg-brand/20" />
                  <div className="h-3 rounded bg-ink-foreground/10" />
                  <div className="h-3 w-5/6 rounded bg-ink-foreground/10" />
                  <div className="mt-3 h-8 rounded-lg bg-brand/40" />
                </div>
              </div>
              <div className="mt-8 flex h-64 w-32 flex-col overflow-hidden rounded-3xl border border-ink-foreground/10 bg-ink-foreground/5 shadow-2xl">
                <div className="h-1.5 w-full bg-brand/50" />
                <div className="flex-1 space-y-2 p-3">
                  <div className="h-20 rounded-xl bg-brand/20" />
                  <div className="h-3 w-3/4 rounded bg-ink-foreground/10" />
                  <div className="h-3 w-1/2 rounded bg-ink-foreground/10" />
                  <div className="mt-2 h-6 rounded-lg bg-brand/40" />
                  <div className="h-6 rounded-lg bg-ink-foreground/10" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Sticky mobile CTA spacer ── */}
        <div className="h-16 md:hidden" />
      </main>

      {/* Sticky bottom CTA — mobile only */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-background/90 px-4 py-3 backdrop-blur-md md:hidden">
        <Link
          to="/"
          hash="book"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-brand py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/30 transition-opacity hover:opacity-90"
        >
          Book a Delivery <ArrowRight className="size-4" />
        </Link>
      </div>

      <SiteFooter />
    </div>
  );
}

function AppStoreLink() {
  return (
    <a
      href="#"
      aria-label="Download on the App Store"
      className="inline-flex items-center gap-3 rounded-xl border border-ink-foreground/20 bg-ink-foreground/10 px-5 py-3 text-ink-foreground transition-all hover:border-ink-foreground/30 hover:bg-ink-foreground/15"
    >
      <svg viewBox="0 0 24 24" className="size-6 shrink-0 fill-current" aria-hidden="true">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
      </svg>
      <div className="text-left leading-tight">
        <p className="text-[10px] opacity-65">Download on the</p>
        <p className="text-sm font-bold">App Store</p>
      </div>
    </a>
  );
}

function PlayStoreLink() {
  return (
    <a
      href="#"
      aria-label="Get it on Google Play"
      className="inline-flex items-center gap-3 rounded-xl border border-ink-foreground/20 bg-ink-foreground/10 px-5 py-3 text-ink-foreground transition-all hover:border-ink-foreground/30 hover:bg-ink-foreground/15"
    >
      <svg viewBox="0 0 24 24" className="size-6 shrink-0 fill-current" aria-hidden="true">
        <path d="M3 20.5v-17c0-.59.34-1.11.84-1.35L13.69 12 3.84 21.85C3.34 21.61 3 21.09 3 20.5zm13.81-5.38L6.05 21.34l8.49-8.49 2.27 2.27zM20.16 10.81c.34.27.59.69.59 1.19s-.22.9-.57 1.18l-2.29 1.32-2.5-2.5 2.5-2.5 2.27 1.31zM6.05 2.66l10.76 6.22-2.27 2.27-8.49-8.49z" />
      </svg>
      <div className="text-left leading-tight">
        <p className="text-[10px] opacity-65">Get it on</p>
        <p className="text-sm font-bold">Google Play</p>
      </div>
    </a>
  );
}
