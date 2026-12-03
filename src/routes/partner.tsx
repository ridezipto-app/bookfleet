import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BarChart2, Clock, Headphones, IndianRupee, Smartphone, ShieldCheck, Truck } from "lucide-react";
import { PulsatingButton } from "@/components/ui/pulsating-button";
import SpotlightCard from "@/components/ui/spotlight-card";
import { AppDownloadModal } from "@/components/app-download-modal";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import heroTruck from "@/assets/hero-truck.jpg";

export const Route = createFileRoute("/partner")({
  head: () => ({
    meta: [
      { title: "Become a Bookfleet Delivery Partner" },
      {
        name: "description",
        content:
          "Turn your bike, scooty, auto, pickup or mini truck into an earning opportunity with Bookfleet. Flexible working, order opportunities, digital onboarding.",
      },
      { property: "og:title", content: "Become a Bookfleet Delivery Partner" },
      {
        property: "og:description",
        content: "Flexible earnings with your own vehicle. Join Bookfleet today.",
      },
    ],
  }),
  component: PartnerPage,
});

const BENEFITS = [
  {
    icon: Clock,
    title: "Flexible Working",
    copy: "Work on your own schedule. Accept orders when you want, skip when you don't.",
  },
  {
    icon: Truck,
    title: "Multiple Vehicle Categories",
    copy: "Onboard with any vehicle — bike, scooty, auto, pickup or mini truck.",
  },
  {
    icon: BarChart2,
    title: "Order Opportunities",
    copy: "Receive delivery requests from customers and businesses in your area.",
  },
  {
    icon: IndianRupee,
    title: "Earnings Tracking",
    copy: "Track your daily and weekly earnings in real time from the partner app.",
  },
  {
    icon: Smartphone,
    title: "Digital Onboarding",
    copy: "Complete your onboarding digitally. No paperwork, no office visits required.",
  },
  {
    icon: Headphones,
    title: "Delivery Support",
    copy: "Our partner support team is available to help you with any issues during deliveries.",
  },
];

function PartnerPage() {
  const [showModal, setShowModal] = useState(false);
  return (
    <div className="min-h-screen">
      <SiteHeader overlay />
      <main>
        {/* ── Hero ── */}
        <section className="relative min-h-[520px] overflow-hidden rounded-b-3xl text-ink-foreground">
          <img
            src="/assets/partner-hero-bg.png"
            alt="Bookfleet delivery partners"
            className="absolute inset-0 size-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

          <div className="container-page relative grid items-center gap-8 pb-12 pt-44 lg:grid-cols-[1fr_460px]">
            {/* Left — text */}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
                Delivery Partners
              </p>
              <h1 className="mt-3 text-4xl font-extrabold leading-tight md:text-5xl">
                Become a Bookfleet Delivery Partner
              </h1>
              <p className="mt-4 max-w-md text-lg opacity-70">
                Turn your bike, scooty, auto, pickup or mini truck into an earning opportunity
                with Bookfleet.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                {[
                  { icon: Clock, label: "Flexible working hours" },
                  { icon: IndianRupee, label: "Competitive earnings" },
                  { icon: Headphones, label: "24x7 support" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-sm"
                  >
                    <Icon className="size-4 shrink-0 text-brand" />
                    <p className="text-xs font-semibold text-white">{label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <PulsatingButton
                  onClick={() => setShowModal(true)}
                  className="rounded-full bg-brand px-6 py-3 text-sm font-bold text-white"
                  pulseColor="rgba(37,99,235,0.5)"
                  duration="1.8s"
                >
                  Join as a Delivery Partner
                </PulsatingButton>
                <a
                  href="https://play.google.com/store/apps/details?id=com.ridezipto.partner"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
                >
                  Download Partner App
                </a>
              </div>
            </div>

            {/* Right — CTA card */}
            <SpotlightCard theme="light" className="h-fit text-foreground" style={{ padding: '1.75rem', borderRadius: '1rem' }}>
              <h2 className="text-2xl font-extrabold">Ready to get started?</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Complete a quick 3-step online registration — personal details, vehicle
                info and KYC documents. No office visit required.
              </p>
              <ul className="mt-5 space-y-3 text-sm">
                {[
                  "Fill in your personal details",
                  "Add your vehicle type & registration number",
                  "Upload Aadhaar, Driving Licence & profile photo",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-[10px] font-extrabold text-brand">
                      {i + 1}
                    </span>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <PulsatingButton
                onClick={() => setShowModal(true)}
                className="mt-7 w-full rounded-xl bg-brand py-3.5 text-sm font-bold text-white"
                pulseColor="rgba(37,99,235,0.5)"
                duration="1.8s"
              >
                Start Registration
              </PulsatingButton>
              <p className="mt-3 text-center text-[11px] text-muted-foreground">
                Takes about 3 minutes · 100% online
              </p>
            </SpotlightCard>
          </div>
        </section>

        {/* ── Benefits ── */}
        <section className="container-page py-20">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">
              Why join Bookfleet
            </p>
            <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">
              Benefits of being a delivery partner
            </h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, title, copy }) => (
              <SpotlightCard
                key={title}
                theme="light"
                className="flex gap-4"
                style={{ padding: '1.25rem', borderRadius: '1rem' }}
              >
                <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand/10 ring-1 ring-brand/20">
                  <Icon className="size-5 text-brand" />
                </div>
                <div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{copy}</p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* ── How it works ── */}
        <section className="bg-muted/40 py-20">
          <div className="container-page">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">
                Getting started
              </p>
              <h2 className="mt-2 text-3xl font-extrabold">How to join</h2>
            </div>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { num: "01", title: "Apply Online", copy: "Submit your application with your basic details and vehicle information." },
                { num: "02", title: "Document Verification", copy: "Complete a simple digital KYC process. Your documents are verified securely." },
                { num: "03", title: "Download Partner App", copy: "Install the Bookfleet Partner App to start receiving and managing delivery orders." },
                { num: "04", title: "Start Earning", copy: "Go online, accept orders in your area, and start earning from day one." },
              ].map((s) => (
                <div key={s.num}>
                  <span className="font-display text-5xl font-extrabold leading-none text-brand/15">
                    {s.num}
                  </span>
                  <h3 className="mt-3 font-bold">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="relative overflow-hidden py-16 text-ink-foreground">
          <img
            src="/assets/city-bg.png"
            alt=""
            aria-hidden
            className="absolute inset-0 size-full object-cover object-center"
          />
          {/* Dark overlay so text stays readable over the light illustration */}
          <div className="absolute inset-0 bg-black/70" />
          <div className="container-page relative z-10 flex flex-col items-center gap-6 text-center">
            <ShieldCheck className="size-10 text-brand" />
            <h2 className="text-3xl font-extrabold">Ready to start earning?</h2>
            <p className="max-w-md opacity-65">
              Join the Bookfleet delivery partner network today.
            </p>
            <div className="flex flex-wrap gap-4">
              <PulsatingButton
                onClick={() => setShowModal(true)}
                className="rounded-full bg-brand px-8 py-3.5 text-sm font-bold text-white"
                pulseColor="rgba(37,99,235,0.5)"
                duration="1.8s"
              >
                Join as a Delivery Partner
              </PulsatingButton>
              <a
                href="https://play.google.com/store/apps/details?id=com.ridezipto.partner"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/20 px-8 py-3.5 text-sm font-semibold text-ink-foreground transition-colors hover:bg-ink-foreground/10"
              >
                Download Partner App
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      {showModal && <AppDownloadModal type="partner" onClose={() => setShowModal(false)} />}
    </div>
  );
}

