import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  FileText,
  Package,
  Pill,
  ShoppingBag,
  Truck,
  UtensilsCrossed,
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
    icon: Package,
    title: "Parcel Delivery",
    copy: "Fast local delivery for parcels and packages of all sizes.",
    vehicles: "Bike · Scooty",
  },
  {
    icon: UtensilsCrossed,
    title: "Food Delivery",
    copy: "Move food from restaurants and cloud kitchens to customers quickly.",
    vehicles: "Bike · Scooty",
  },
  {
    icon: Pill,
    title: "Medicine Delivery",
    copy: "Local delivery support for pharmacies and healthcare businesses.",
    vehicles: "Bike · Scooty",
  },
  {
    icon: FileText,
    title: "Document Delivery",
    copy: "Fast and secure movement of important documents.",
    vehicles: "Bike · Scooty",
  },
  {
    icon: ShoppingBag,
    title: "Grocery & Essentials",
    copy: "Local movement of groceries and everyday essentials.",
    vehicles: "Scooty · Auto",
  },
  {
    icon: Building2,
    title: "Business Delivery",
    copy: "On-demand logistics support for MSMEs and local businesses.",
    vehicles: "All vehicles",
  },
  {
    icon: Truck,
    title: "Goods Transportation",
    copy: "Move larger items and bulk goods using Auto, Pickup and Mini Truck.",
    vehicles: "Auto · Pickup · Mini Truck",
  },
];

function ServicesPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader overlay />
      <main>
        {/* ── Hero ── */}
        <section
          className="relative overflow-hidden rounded-b-3xl text-ink-foreground"
          style={{ minHeight: "480px" }}
        >
          <img
            src={heroTruck}
            alt="Bookfleet delivery services"
            className="absolute inset-0 size-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />

          <div className="container-page relative pb-16 pt-44">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Our services</p>
            <h1 className="mt-3 max-w-xl text-4xl font-extrabold leading-tight md:text-5xl">
              One Platform. Multiple Delivery Needs.
            </h1>
            <p className="mt-4 max-w-md text-lg opacity-70">
              From a single document to a truckload of goods — Bookfleet has the right vehicle for
              every delivery.
            </p>
            <Link
              to="/"
              hash="book"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
            >
              Book a Delivery <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>

        {/* ── Service cards ── */}
        <section className="container-page py-20">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">
              What we deliver
            </p>
            <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">Delivery for every need</h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {SERVICES.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.title}
                  className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]"
                >
                  <div className="grid size-12 place-items-center rounded-xl bg-brand/10 ring-1 ring-brand/20">
                    <Icon className="size-6 text-brand" />
                  </div>
                  <h3 className="mt-4 font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.copy}</p>
                  <p className="mt-4 border-t border-border pt-3 text-xs font-semibold text-brand">
                    {s.vehicles}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── Vehicle section ── */}
        <section className="border-t border-border bg-muted/40 py-20">
          <div className="container-page">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">Fleet</p>
                <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">Choose your vehicle</h2>
              </div>
              <Link
                to="/"
                hash="book"
                className="text-sm font-semibold text-brand hover:underline"
              >
                Get fare estimate →
              </Link>
            </div>

            <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-card">
              <table className="w-full text-left text-sm">
                <thead className="bg-muted/70 text-xs uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-5 py-4">Vehicle</th>
                    <th className="px-5 py-4">Best For</th>
                    <th className="px-5 py-4">Capacity</th>
                    <th className="px-5 py-4">Size</th>
                    <th className="px-5 py-4">Base Fare*</th>
                  </tr>
                </thead>
                <tbody>
                  {VEHICLES.map((v) => (
                    <tr key={v.id} className="border-t border-border">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={VEHICLE_IMAGES[v.id] ?? "/assets/bike.png"}
                            alt={v.name}
                            className="h-8 w-12 object-contain"
                          />
                          <span className="font-semibold">{v.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-xs text-muted-foreground">{v.bestFor}</td>
                      <td className="px-5 py-4 text-muted-foreground">{v.capacity}</td>
                      <td className="px-5 py-4 text-muted-foreground">{v.size}</td>
                      <td className="px-5 py-4 font-semibold">₹{v.baseFare}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              * Indicative base fares. Final fare calculated by our pricing engine based on
              distance and applicable charges.
            </p>

            <Link
              to="/"
              hash="book"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
            >
              Get fare estimate <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>

        {/* ── Business CTA ── */}
        <section className="bg-ink py-16 text-ink-foreground">
          <div className="container-page flex flex-col items-center gap-6 text-center">
            <Building2 className="size-10 text-brand" />
            <h2 className="text-3xl font-extrabold">Delivering for your business?</h2>
            <p className="max-w-md opacity-65">
              Set up a business account for volume deliveries, priority support, and dedicated
              account management.
            </p>
            <Link
              to="/business"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/25 transition-opacity hover:opacity-90"
            >
              Partner With Bookfleet <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
