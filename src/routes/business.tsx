import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { ArrowRight, BarChart2, Building2, Clock, IndianRupee, Navigation2, Truck, Users } from "lucide-react";
import { toast } from "sonner";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import heroTruck from "@/assets/hero-truck.jpg";
import { Button as StatefulButton } from "@/components/ui/stateful-button";
import SpotlightCard from "@/components/ui/spotlight-card";

export const Route = createFileRoute("/business")({
  head: () => ({
    meta: [
      { title: "Business Delivery Solutions | Bookfleet" },
      {
        name: "description",
        content:
          "Bookfleet helps restaurants, pharmacies, retailers, D2C brands, MSMEs and local businesses fulfil their deliveries without maintaining a dedicated delivery fleet.",
      },
      { property: "og:title", content: "Business Delivery Solutions | Bookfleet" },
      {
        property: "og:description",
        content: "On-demand delivery for restaurants, retailers, MSMEs and local businesses.",
      },
    ],
  }),
  component: BusinessPage,
});

const BENEFITS = [
  {
    icon: Clock,
    title: "On-Demand Delivery",
    copy: "Get a delivery partner when you need one — no advance booking, no fixed schedules.",
  },
  {
    icon: Truck,
    title: "Multiple Vehicle Options",
    copy: "Bikes for food orders. Autos for groceries. Pickups and mini trucks for bulk goods.",
  },
  {
    icon: Navigation2,
    title: "Live Tracking",
    copy: "Track every delivery in real time. Share live status with your customers.",
  },
  {
    icon: IndianRupee,
    title: "Transparent Pricing",
    copy: "Know the fare before confirming. No hidden charges, no surge surprises.",
  },
  {
    icon: BarChart2,
    title: "Scalable Operations",
    copy: "Scale up deliveries during peak hours without adding headcount or vehicles.",
  },
  {
    icon: Users,
    title: "Dedicated Support",
    copy: "Business accounts get priority support and a dedicated point of contact.",
  },
];

const BUSINESS_CATEGORIES = [
  "Restaurant / Cloud Kitchen",
  "Pharmacy / Healthcare",
  "Retail / General Store",
  "D2C Brand",
  "MSME / Manufacturing",
  "E-commerce",
  "Courier / Logistics",
  "Other",
];

const VEHICLE_OPTIONS = [
  "Bike",
  "Scooty",
  "Auto",
  "Pickup",
  "Mini Truck",
  "Multiple vehicles",
];

const DELIVERY_RANGES = [
  "Less than 10",
  "10 – 50",
  "50 – 200",
  "200+",
];

function BusinessPage() {
  const [businessName, setBusinessName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [category, setCategory] = useState(BUSINESS_CATEGORIES[0]!);
  const [deliveries, setDeliveries] = useState(DELIVERY_RANGES[0]!);
  const [vehicleReq, setVehicleReq] = useState(VEHICLE_OPTIONS[0]!);
  const [message, setMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  function resetForm() {
    setBusinessName(""); setContactPerson(""); setMobile(""); setEmail("");
    setCity(""); setCategory(BUSINESS_CATEGORIES[0]!);
    setDeliveries(DELIVERY_RANGES[0]!); setVehicleReq(VEHICLE_OPTIONS[0]!);
    setMessage("");
  }

  return (
    <div className="min-h-screen">
      <SiteHeader overlay />
      <main>
        {/* ── Hero ── */}
        <section className="relative min-h-[520px] overflow-hidden rounded-b-3xl">
          <img
            src="/assets/business-hero-bg.png"
            alt="Bookfleet business team"
            className="absolute inset-0 size-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

          <div className="container-page relative pb-16 pt-44 text-ink-foreground">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Business</p>
            <h1 className="mt-3 max-w-xl text-4xl font-extrabold leading-tight md:text-5xl">
              Powering Local Businesses with On-Demand Delivery
            </h1>
            <p className="mt-4 max-w-lg text-lg opacity-70">
              Bookfleet helps restaurants, pharmacies, retailers, D2C brands, MSMEs and local
              businesses fulfil their deliveries without maintaining a dedicated delivery fleet.
            </p>
            <a
              href="#partner-form"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
            >
              Partner With Bookfleet <ArrowRight className="size-4" />
            </a>
          </div>
        </section>

        {/* ── Benefits ── */}
        <section className="container-page py-20">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">
              Why businesses choose us
            </p>
            <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">
              Everything your business needs
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, title, copy }) => (
              <SpotlightCard
                key={title}
                theme="light"
                style={{ padding: '1.5rem', borderRadius: '1rem' }}
              >
                <div className="grid size-11 place-items-center rounded-xl bg-brand/10 ring-1 ring-brand/20">
                  <Icon className="size-5 text-brand" />
                </div>
                <h3 className="mt-4 font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy}</p>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* ── Who we serve ── */}
        <section className="bg-muted/40 py-16">
          <div className="container-page">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">
                Industries we serve
              </p>
              <h2 className="mt-2 text-3xl font-extrabold">Built for every local business</h2>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {[
                "Restaurants & Cloud Kitchens",
                "Pharmacies & Healthcare",
                "Retail & General Stores",
                "D2C Brands",
                "MSMEs & Manufacturers",
                "E-commerce Sellers",
                "Courier Businesses",
                "Bakeries & Home Businesses",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium shadow-[var(--shadow-card)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── Partnership Form ── */}
        <section id="partner-form" className="scroll-mt-24 py-20">
          <div className="container-page grid items-start gap-12 lg:grid-cols-[1fr_520px]">
            {/* Left */}
            <div className="self-center">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">
                Get started
              </p>
              <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">
                Partner With Bookfleet
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Fill out the form and our business team will get in touch within one business day
                to understand your delivery needs and set up your account.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  "Quick onboarding — get started within 48 hours",
                  "Dedicated business support",
                  "Flexible billing and invoicing",
                  "Real-time delivery dashboard",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <div className="mt-0.5 size-4 shrink-0 rounded-full bg-brand/20 ring-1 ring-brand/30 flex items-center justify-center">
                      <div className="size-1.5 rounded-full bg-brand" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <p className="text-xs text-muted-foreground">
                  Already have an account?{" "}
                  <Link to="/contact" className="font-semibold text-brand hover:underline">
                    Contact support →
                  </Link>
                </p>
              </div>
            </div>

            {/* Form */}
            <SpotlightCard
              theme="light"
              className="h-fit"
              style={{ padding: 0, borderRadius: '1rem' }}
            >
            <form
              ref={formRef}
              onSubmit={(e) => e.preventDefault()}
              className="p-7"
            >
              <h2 className="text-xl font-extrabold">Submit Partnership Request</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                We'll respond within one business day.
              </p>

              <div className="mt-6 space-y-4">
                <Field label="Business Name">
                  <input
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Your business name"
                    className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-ring"
                  />
                </Field>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Contact Person">
                    <input
                      required
                      value={contactPerson}
                      onChange={(e) => setContactPerson(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-ring"
                    />
                  </Field>
                  <Field label="Mobile Number">
                    <input
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="10-digit number"
                      pattern="[0-9]{10}"
                      className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-ring"
                    />
                  </Field>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Email">
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Business email"
                      className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-ring"
                    />
                  </Field>
                  <Field label="City">
                    <input
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Your city"
                      className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-ring"
                    />
                  </Field>
                </div>

                <Field label="Business Category">
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-ring"
                  >
                    {BUSINESS_CATEGORIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </Field>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Avg. Deliveries/Day">
                    <select
                      value={deliveries}
                      onChange={(e) => setDeliveries(e.target.value)}
                      className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-ring"
                    >
                      {DELIVERY_RANGES.map((r) => (
                        <option key={r}>{r}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Vehicle Requirement">
                    <select
                      value={vehicleReq}
                      onChange={(e) => setVehicleReq(e.target.value)}
                      className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-ring"
                    >
                      {VEHICLE_OPTIONS.map((v) => (
                        <option key={v}>{v}</option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field label="Message (Optional)">
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us more about your delivery needs..."
                    className="w-full resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-ring"
                  />
                </Field>
              </div>

              <StatefulButton
                type="button"
                className="mt-6 w-full rounded-xl py-3.5 text-sm font-bold"
                onClick={() => {
                  if (!formRef.current?.reportValidity()) return;
                  return new Promise<void>((resolve) => {
                    toast.success("Partnership request submitted!", { description: "Our business team will contact you within one business day." });
                    resetForm();
                    setTimeout(resolve, 300);
                  });
                }}
              >
                Submit Partnership Request
              </StatefulButton>
            </form>
            </SpotlightCard>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="relative overflow-hidden py-20 text-white">
          {/* Background image */}
          <img
            src="/assets/delivery-cta-bg.png"
            alt=""
            aria-hidden
            className="absolute inset-0 size-full object-cover object-center"
          />
          {/* Dark overlay so text is readable */}
          <div className="absolute inset-0 bg-black/60" />
          <div className="container-page relative z-10 flex flex-col items-center gap-6 text-center">
            <Building2 className="size-10 text-brand" />
            <h2 className="text-3xl font-extrabold">Want to book a delivery right now?</h2>
            <p className="max-w-md opacity-75">
              No account needed. Book a delivery instantly from our website.
            </p>
            <Link
              to="/"
              hash="book"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/25 transition-opacity hover:opacity-90"
            >
              Book a Delivery <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      {children}
    </div>
  );
}
