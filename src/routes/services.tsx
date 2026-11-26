import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FileText,
  MapPin,
  Package,
  Pill,
  ShoppingBag,
  Truck,
  UtensilsCrossed,
  Zap,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { VEHICLES } from "@/lib/porter-data";
import heroTruck from "@/assets/hero-truck.jpg";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Delivery Services | Bookfleet" },
      {
        name: "description",
        content:
          "Bookfleet offers parcel delivery, food delivery, medicine delivery, document delivery, grocery delivery, business delivery and goods transportation — all on one platform.",
      },
      { property: "og:title", content: "Delivery Services | Bookfleet" },
      {
        property: "og:description",
        content: "One platform. Multiple delivery needs. Bike to Mini Truck.",
      },
    ],
  }),
  component: ServicesPage,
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
    index: "01",
    icon: Package,
    image: "/assets/parcel.png",
    title: "Parcel Delivery",
    tagline: "Anything. Anywhere. Fast.",
    copy: "From small envelopes to bulky boxes, we move your parcels across the city with verified delivery partners and live tracking built in.",
    vehicles: ["Bike", "Scooty"],
    color: "from-orange-50 to-amber-50",
    accent: "text-orange-500",
    ring: "ring-orange-200",
    bg: "bg-orange-50",
  },
  {
    index: "02",
    icon: UtensilsCrossed,
    image: "/assets/food-delivery.png",
    title: "Food Delivery",
    tagline: "Hot food. Right on time.",
    copy: "Built for restaurants, cloud kitchens, and food startups. Keep your customers happy with same-day, on-demand delivery powered by Bookfleet.",
    vehicles: ["Bike", "Scooty"],
    color: "from-red-50 to-rose-50",
    accent: "text-red-500",
    ring: "ring-red-200",
    bg: "bg-red-50",
  },
  {
    index: "03",
    icon: Pill,
    image: "/assets/medicine-delivery.png",
    title: "Medicine Delivery",
    tagline: "Healthcare, delivered with care.",
    copy: "Reliable delivery support for pharmacies, clinics, and healthcare brands. Every order handled with the seriousness it deserves.",
    vehicles: ["Bike", "Scooty"],
    color: "from-green-50 to-emerald-50",
    accent: "text-green-600",
    ring: "ring-green-200",
    bg: "bg-green-50",
  },
  {
    index: "04",
    icon: FileText,
    image: "/assets/document-delivery.png",
    title: "Document Delivery",
    tagline: "Secure. Discreet. On time.",
    copy: "Contracts, certificates, legal filings — your critical documents reach the right hands, fast and without compromise.",
    vehicles: ["Bike", "Scooty"],
    color: "from-blue-50 to-sky-50",
    accent: "text-blue-600",
    ring: "ring-blue-200",
    bg: "bg-blue-50",
  },
  {
    index: "05",
    icon: ShoppingBag,
    image: "/assets/grocery-delivery.png",
    title: "Grocery & Essentials",
    tagline: "Daily needs. Delivered daily.",
    copy: "Partner with Bookfleet to move groceries, FMCG products, and household essentials across your city — quickly and reliably.",
    vehicles: ["Scooty", "Auto"],
    color: "from-purple-50 to-violet-50",
    accent: "text-purple-600",
    ring: "ring-purple-200",
    bg: "bg-purple-50",
  },
  {
    index: "06",
    icon: Truck,
    image: "/assets/goods-transportation.png",
    title: "Goods Transportation",
    tagline: "Heavy loads. No problem.",
    copy: "Move furniture, appliances, raw material, and bulk inventory with our Auto, Pickup, and Mini Truck fleet — built for the big moves.",
    vehicles: ["Auto", "Pickup", "Mini Truck"],
    color: "from-yellow-50 to-amber-50",
    accent: "text-yellow-600",
    ring: "ring-yellow-200",
    bg: "bg-yellow-50",
  },
];

function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader overlay />
      <main>

        {/* ── Hero ── */}
        <section className="relative flex min-h-[600px] items-end overflow-hidden">
          <img
            src={heroTruck}
            alt="Bookfleet delivery services"
            className="absolute inset-0 size-full object-cover object-center scale-105"
          />
          {/* Layered overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

          <div className="container-page relative z-10 pb-20 pt-48">
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                <Zap className="size-3.5 text-brand" />
                7 service categories · Pan India
              </div>
              <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight text-white md:text-6xl lg:text-7xl">
                Every delivery.<br />
                <em className="not-italic text-brand" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: "italic" }}>
                  One platform.
                </em>
              </h1>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-white/60">
                From a single document to a truckload of goods — Bookfleet has the right vehicle, the right partner, and the right price.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/login"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-blue-600 py-3.5 pl-6 pr-2.5 text-sm font-bold text-white shadow-xl shadow-blue-600/30 transition-opacity hover:opacity-90"
                >
                  Book a Delivery
                  <span className="grid size-8 place-items-center rounded-full bg-white/20 transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="size-4" />
                  </span>
                </Link>
                <Link
                  to="/business"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20"
                >
                  Business solutions
                </Link>
              </div>
              {/* Stat row */}
              <div className="mt-10 flex flex-wrap gap-6">
                {[
                  { icon: MapPin, label: "Pan India coverage" },
                  { icon: CheckCircle2, label: "1,200+ verified partners" },
                  { icon: Zap, label: "Book in under 2 minutes" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 text-sm text-white/50">
                    <Icon className="size-4 text-brand" />
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Services — editorial alternating layout ── */}
        <section className="py-24">
          <div className="container-page">
            {/* Section header */}
            <div className="mb-16 flex flex-col gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">What we deliver</span>
              <h2 className="text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
                Built for every need.
              </h2>
            </div>

            {/* Service rows */}
            <div className="space-y-0">
              {SERVICES.map((s, i) => {
                const Icon = s.icon;
                const isEven = i % 2 === 0;
                return (
                  <div
                    key={s.title}
                    className="group grid grid-cols-1 items-center gap-0 border-t border-slate-100 py-12 last:border-b lg:grid-cols-2 lg:gap-16"
                  >
                    {/* Text side */}
                    <div className={`flex flex-col ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                      <div className="flex items-start gap-5">
                        {/* Index */}
                        <span className="mt-1 shrink-0 font-mono text-xs font-bold text-slate-300">
                          {s.index}
                        </span>
                        <div className="flex-1">
                          {/* Icon + title */}
                          <div className="flex items-center gap-3">
                            <div className={`grid size-10 place-items-center rounded-xl ${s.bg} ring-1 ${s.ring}`}>
                              <Icon className={`size-5 ${s.accent}`} />
                            </div>
                            <h3 className="text-xl font-extrabold text-foreground">{s.title}</h3>
                          </div>
                          {/* Tagline */}
                          <p className={`mt-3 text-sm font-bold uppercase tracking-widest ${s.accent}`}>
                            {s.tagline}
                          </p>
                          {/* Copy */}
                          <p className="mt-3 max-w-md text-base leading-relaxed text-slate-500">
                            {s.copy}
                          </p>
                          {/* Vehicle tags */}
                          <div className="mt-5 flex flex-wrap gap-2">
                            {s.vehicles.map((v) => (
                              <span
                                key={v}
                                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600"
                              >
                                <Truck className="size-3" /> {v}
                              </span>
                            ))}
                          </div>
                          {/* CTA */}
                          <Link
                            to="/login"
                            className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 opacity-0 transition-all duration-200 group-hover:opacity-100"
                          >
                            Book now <ArrowRight className="size-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>

                    {/* Image side */}
                    <div className={`mt-8 lg:mt-0 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                      <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${s.color} aspect-[4/3]`}>
                        <img
                          src={s.image}
                          alt={s.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {/* Subtle vignette */}
                        <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/5" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Vehicle showcase ── */}
        <section className="bg-[#f8f9ff] py-24">
          <div className="container-page">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Our fleet</span>
                <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
                  Pick your vehicle.
                </h2>
                <p className="mt-3 max-w-md text-base text-slate-500">
                  Every vehicle comes with a verified partner, live tracking, and transparent pricing.
                </p>
              </div>
              <Link
                to="/login"
                className="group inline-flex items-center gap-2 rounded-full border border-blue-600/30 bg-white px-5 py-2.5 text-sm font-semibold text-blue-600 shadow-sm transition-all hover:bg-blue-600 hover:text-white"
              >
                Get fare estimate <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {VEHICLES.map((v) => (
                <div
                  key={v.id}
                  className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/20 hover:shadow-[0_12px_32px_-8px_rgba(59,130,246,0.18)]"
                >
                  {/* Vehicle image */}
                  <div className="flex h-28 items-center justify-center rounded-xl bg-slate-50">
                    <img
                      src={VEHICLE_IMAGES[v.id] ?? "/assets/bike.png"}
                      alt={v.name}
                      className="h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <h3 className="mt-4 font-extrabold text-foreground">{v.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{v.bestFor}</p>
                  <div className="mt-4 flex items-end justify-between border-t border-slate-100 pt-4">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Capacity</p>
                      <p className="mt-0.5 text-xs font-semibold text-foreground">{v.capacity}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">From</p>
                      <p className="mt-0.5 text-sm font-extrabold text-brand">₹{v.baseFare}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs text-slate-400">
              * Indicative base fares. Final fare calculated by distance and applicable charges.
            </p>
          </div>
        </section>

        {/* ── Business CTA ── */}
        <section className="container-page py-16 pb-24">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#0f1f4a] via-[#0d1a3e] to-[#060d20] shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2">

              {/* Left — text */}
              <div className="relative flex flex-col justify-center px-10 py-16 lg:px-14 lg:py-20">
                {/* Subtle blue glow */}
                <div className="pointer-events-none absolute -left-20 top-0 size-72 rounded-full bg-brand/20 blur-[80px]" />
                <div className="relative z-10">
                  <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand">
                    <Building2 className="size-3" /> For businesses
                  </span>
                  <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white md:text-4xl xl:text-5xl">
                    Deliveries at{" "}
                    <em className="not-italic text-brand" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: "italic" }}>
                      scale.
                    </em>
                    <br />No headaches.
                  </h2>
                  <p className="mt-4 max-w-sm text-base leading-relaxed text-white/50">
                    Dedicated fleet, volume pricing, real-time dashboards, and a team that handles logistics so you don't have to.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      to="/business"
                      className="group inline-flex items-center gap-2.5 rounded-full bg-brand py-3 pl-5 pr-2.5 text-sm font-bold text-white shadow-lg shadow-brand/30 transition-opacity hover:opacity-90"
                    >
                      Get started
                      <span className="grid size-7 place-items-center rounded-full bg-white/20 transition-transform group-hover:translate-x-0.5">
                        <ArrowRight className="size-3.5" />
                      </span>
                    </Link>
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-bold text-white/70 transition-all hover:border-white/30 hover:text-white"
                    >
                      Talk to sales
                    </Link>
                  </div>
                </div>
              </div>

              {/* Right — stat cards grid */}
              <div className="relative flex items-center justify-center border-t border-white/5 bg-white/[0.03] px-10 py-14 lg:border-l lg:border-t-0">
                <div className="pointer-events-none absolute right-0 top-0 size-64 rounded-full bg-blue-500/10 blur-[80px]" />
                <div className="relative z-10 grid w-full max-w-sm grid-cols-2 gap-4">
                  {[
                    { value: "1,200+", label: "Verified partners", icon: CheckCircle2 },
                    { value: "50+", label: "Cities covered", icon: MapPin },
                    { value: "2 min", label: "Avg booking time", icon: Zap },
                    { value: "24/7", label: "Priority support", icon: Building2 },
                  ].map(({ value, label, icon: Icon }) => (
                    <div
                      key={label}
                      className="flex flex-col gap-2 rounded-2xl border border-white/8 bg-white/5 p-5 backdrop-blur-sm"
                    >
                      <Icon className="size-4 text-brand" />
                      <p className="text-2xl font-extrabold text-white">{value}</p>
                      <p className="text-xs leading-tight text-white/40">{label}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>

      </main>
      <SiteFooter />
    </div>
  );
}
