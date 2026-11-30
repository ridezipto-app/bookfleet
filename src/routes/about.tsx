import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  IndianRupee,
  MapPin,
  Navigation2,
  ShieldCheck,
  Smartphone,
  Users,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import heroTruck from "@/assets/hero-truck.jpg";
import SpotlightCard from "@/components/ui/spotlight-card";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Bookfleet — Moving India, One Delivery at a Time" },
      {
        name: "description",
        content:
          "Bookfleet is a technology-driven hyperlocal logistics platform connecting individuals and businesses with delivery partners through transparent pricing and multiple vehicle options.",
      },
      { property: "og:title", content: "About Bookfleet" },
      {
        property: "og:description",
        content: "Technology-driven hyperlocal logistics. Fast, reliable, affordable.",
      },
    ],
  }),
  component: AboutPage,
});

const TRUST_ITEMS = [
  { icon: ShieldCheck, label: "Verified Delivery Partners" },
  { icon: IndianRupee, label: "Secure Payments" },
  { icon: Navigation2, label: "Live Tracking" },
  { icon: IndianRupee, label: "Transparent Pricing" },
  { icon: Users, label: "Customer Support" },
];

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Reliability",
    copy: "We build systems and processes that ensure deliveries are completed on time, every time.",
  },
  {
    icon: IndianRupee,
    title: "Transparency",
    copy: "Customers know the fare before they confirm. No hidden charges, no surprises.",
  },
  {
    icon: Users,
    title: "Empowerment",
    copy: "We create earning opportunities for delivery partners and operational leverage for businesses.",
  },
  {
    icon: Building2,
    title: "Scalability",
    copy: "Our platform is designed to grow — from a single individual booking to enterprise-level logistics.",
  },
  {
    icon: Smartphone,
    title: "Technology",
    copy: "Every step of the delivery journey — booking, dispatch, tracking, payment — runs on our technology.",
  },
  {
    icon: MapPin,
    title: "Local First",
    copy: "We understand intra-city logistics deeply and build solutions that work for Indian roads and markets.",
  },
];

function AboutPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader overlay />
      <main>
        {/* ── Hero ── */}
        <section className="relative min-h-[560px] overflow-hidden rounded-b-3xl">
          <img
            src={heroTruck}
            alt="Bookfleet delivery vehicle on an Indian city street"
            className="absolute inset-0 size-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />

          <div className="container-page relative pb-16 pt-44 text-ink-foreground">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">About Us</p>
            <h1 className="mt-3 max-w-xl text-4xl font-extrabold leading-tight md:text-5xl">
              Moving India, One Delivery at a Time.
            </h1>
            <p className="mt-4 max-w-lg text-lg opacity-70">
              Bookfleet is a technology-driven hyperlocal logistics platform built to make local
              delivery simple, reliable and accessible.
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

        {/* ── Our Story ── */}
        <section className="container-page py-20">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">Our story</p>
            <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">
              Built to simplify local delivery
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                Bookfleet is a technology-driven hyperlocal logistics platform built to make local
                delivery simple, reliable and accessible for everyone.
              </p>
              <p>
                We connect individuals and businesses with delivery partners through technology,
                transparent pricing and multiple vehicle options. From a small parcel to business
                inventory, Bookfleet helps customers move what they need, when they need it.
              </p>
              <p>
                Our vision is to build a scalable logistics network that empowers local businesses,
                creates opportunities for delivery partners, and makes intra-city movement easier
                for everyone.
              </p>
            </div>
          </div>
        </section>

        {/* ── Values ── */}
        <section className="bg-muted/40 py-20">
          <div className="container-page">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">
                What we stand for
              </p>
              <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">Our values</h2>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {VALUES.map(({ icon: Icon, title, copy }) => (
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
          </div>
        </section>

        {/* ── Leadership ── */}
        <section className="container-page py-20">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">Leadership</p>
            <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">The team behind Bookfleet</h2>
          </div>
          <div className="mt-12 flex justify-center">
            <SpotlightCard theme="light" className="w-full max-w-sm text-center" style={{ padding: '2rem', borderRadius: '1rem' }}>
              <div className="mx-auto grid size-20 place-items-center rounded-2xl bg-brand/10 ring-2 ring-brand/20">
                <span className="font-display text-3xl font-extrabold text-brand">A</span>
              </div>
              <h3 className="mt-5 text-xl font-extrabold">Ashwini Kumar Sahoo</h3>
              <p className="mt-1 text-sm font-semibold text-brand">Founder &amp; CEO</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Building Bookfleet with a vision to create a technology-driven, scalable hyperlocal
                logistics network that empowers businesses and delivery partners across India.
              </p>
            </SpotlightCard>
          </div>
        </section>

        {/* ── Trust ── */}
        <section className="bg-ink py-20 text-ink-foreground">
          <div className="container-page">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">
                Why customers trust us
              </p>
              <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">Built on trust</h2>
            </div>
            <div className="mt-12 flex flex-wrap justify-center gap-4">
              {TRUST_ITEMS.map(({ icon: Icon, label }) => (
                <SpotlightCard
                  key={label}
                  theme="dark"
                  className="flex items-center gap-3"
                  style={{ padding: '1rem 1.25rem', borderRadius: '0.75rem' }}
                >
                  <div className="grid size-9 place-items-center rounded-lg bg-brand/20">
                    <Icon className="size-4 text-brand" />
                  </div>
                  <p className="text-sm font-semibold">{label}</p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="container-page py-20 text-center">
          <h2 className="text-3xl font-extrabold md:text-4xl">Ready to move something?</h2>
          <p className="mt-3 text-muted-foreground">
            Book a delivery in minutes. Track it live. Get it done.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              hash="book"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/25 transition-opacity hover:opacity-90"
            >
              Book a Delivery <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/business"
              className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-3.5 text-sm font-bold transition-colors hover:bg-muted"
            >
              Business Partnership
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
