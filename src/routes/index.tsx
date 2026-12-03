import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { AvatarCircles } from "@/components/ui/avatar-circles";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  FileText,
  IndianRupee,
  MapPin,
  Navigation2,
  Package,
  Pill,
  Play,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Star,
  Truck,
  UtensilsCrossed,
  Users,
  Zap,
} from "lucide-react";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import SpotlightCard from "@/components/ui/spotlight-card";
import { AppDownloadModal } from "@/components/app-download-modal";
import { VEHICLES } from "@/lib/porter-data";
import AnimatedContent from "@/components/animated-content";
import { useAuth } from "@/lib/auth-context";
import { BackgroundCubesGrid } from "@/components/ui/background-cubes-grid";
import { CloudShader } from "@/components/ui/cloud-shader";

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
    emoji: "📦",
    image: "/assets/parcel.png",
    gradient: "from-orange-50 to-amber-100",
    iconBg: "bg-orange-100",
    iconColor: "text-orange-500",
    title: "Parcel Delivery",
    copy: "Fast local delivery for parcels and packages.",
  },
  {
    icon: UtensilsCrossed,
    emoji: "🍱",
    image: "/assets/food-delivery.png",
    gradient: "from-red-50 to-rose-100",
    iconBg: "bg-red-100",
    iconColor: "text-red-500",
    title: "Food Delivery",
    copy: "Move food from restaurants and cloud kitchens.",
  },
  {
    icon: Pill,
    emoji: "💊",
    image: "/assets/medicine-delivery.png",
    gradient: "from-green-50 to-emerald-100",
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    title: "Medicine Delivery",
    copy: "Delivery support for pharmacies and healthcare.",
  },
  {
    icon: FileText,
    emoji: "📄",
    image: "/assets/document-delivery.png",
    gradient: "from-blue-50 to-sky-100",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    title: "Document Delivery",
    copy: "Fast and secure movement of important documents.",
  },
  {
    icon: ShoppingBag,
    emoji: "🛒",
    image: "/assets/grocery-delivery.png",
    gradient: "from-purple-50 to-violet-100",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    title: "Grocery & Essentials",
    copy: "Local movement of groceries and daily essentials.",
  },
  {
    icon: Truck,
    emoji: "🚛",
    image: "/assets/goods-transportation.png",
    gradient: "from-yellow-50 to-amber-100",
    iconBg: "bg-yellow-100",
    iconColor: "text-yellow-600",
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
  const { user } = useAuth();
  const navigate = useNavigate({ from: "/" });
  const [showAppModal, setShowAppModal] = useState(false);
  const [showPartnerModal, setShowPartnerModal] = useState(false);

  const handleBook = () => {
    if (user) navigate({ to: "/book" });
    else setShowAppModal(true);
  };

  return (
    <div className="min-h-screen">
      <SiteHeader overlay />
      <main>
        {/* ── Hero ── */}
        <section className="relative min-h-[90vh] overflow-hidden pb-0 pt-36 md:pt-40">
          {/* Animated cubes background */}
          <BackgroundCubesGrid className="absolute inset-0" />

          {/* Large "bookfleet" watermark text behind everything */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] flex items-end justify-center overflow-hidden"
            aria-hidden
          >
            <span
              className="select-none whitespace-nowrap text-[22vw] font-black leading-none tracking-tighter text-brand/[0.12]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: "italic" }}
            >
              bookfleet
            </span>
          </div>

          {/* Split layout */}
          <div className="container-page relative z-10 flex flex-col items-center gap-6 lg:flex-row lg:items-end lg:gap-0">

            {/* ── Left: text content ── */}
            <div className="flex w-full flex-col items-center text-center lg:w-1/2 lg:items-start lg:pb-20 lg:text-left">
              {/* Eyebrow badge */}
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-1.5 text-xs font-semibold text-foreground shadow-sm">
                <Zap className="size-3.5 text-brand" />
                Instant booking · No subscription
              </div>

              {/* Giant heading */}
              <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
                Move anything.{" "}
                <em
                  className="not-italic text-brand"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 800, fontStyle: "italic" }}
                >
                  Anytime.
                </em>
                <br />
                <span className="text-foreground/20">At any distance.</span>
              </h1>

              <p className="mt-5 max-w-sm text-sm leading-relaxed text-foreground/55 sm:max-w-md sm:text-base md:text-lg">
                Book a verified delivery partner in minutes — bike, scooty, auto, pickup or mini truck.
                Live tracking from pickup to doorstep.
              </p>

              {/* CTAs */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <InteractiveHoverButton
                  onClick={handleBook}
                  className="border-black/20 bg-black text-white shadow-lg shadow-black/20 py-3 text-sm font-bold"
                  dotColor="#ffffff"
                  revealBg="#ffffff"
                  revealText="#000000"
                >
                  Book a Delivery
                </InteractiveHoverButton>
                <button
                  onClick={() => setShowPartnerModal(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-5 py-3 text-sm font-bold text-foreground shadow-sm transition-colors hover:bg-black/5"
                >
                  <Play className="size-3.5 fill-current" /> Become a Partner
                </button>
              </div>

              {/* Trust row */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-foreground/50 sm:text-sm lg:justify-start">
                {["No subscription", "Fare shown upfront", "Verified partners", "Pan India"].map((t) => (
                  <span key={t} className="flex items-center gap-1.5">
                    <CheckCircle2 className="size-3.5 text-brand" /> {t}
                  </span>
                ))}
              </div>

              {/* Social proof pills — desktop only */}
              <div className="mt-6 hidden flex-wrap gap-3 lg:flex">
                <div className="inline-flex items-center gap-2 rounded-2xl border border-black/8 bg-white px-4 py-2.5 shadow-sm">
                  <span className="relative flex size-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
                    <span className="relative inline-flex size-2.5 rounded-full bg-brand" />
                  </span>
                  <span className="text-sm font-semibold">240+ deliveries today</span>
                </div>
                <div className="inline-flex items-center gap-2 rounded-2xl border border-black/8 bg-white px-4 py-2.5 shadow-sm">
                  <Star className="size-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-semibold">4.8 avg rating</span>
                </div>
                <div className="inline-flex items-center gap-3 rounded-2xl border border-black/8 bg-white px-4 py-2.5 shadow-sm">
                  <AvatarCircles
                    numPeople={1200}
                    avatarUrls={[
                      { imageUrl: "https://i.pravatar.cc/40?img=11", profileUrl: "#" },
                      { imageUrl: "https://i.pravatar.cc/40?img=32", profileUrl: "#" },
                      { imageUrl: "https://i.pravatar.cc/40?img=47", profileUrl: "#" },
                      { imageUrl: "https://i.pravatar.cc/40?img=68", profileUrl: "#" },
                    ]}
                    className="[&_img]:h-7 [&_img]:w-7 [&_a:last-child]:h-7 [&_a:last-child]:w-7 [&_a:last-child]:text-[10px]"
                  />
                  <span className="text-sm font-semibold">1,200+ partners</span>
                </div>
              </div>
            </div>

            {/* ── Right: delivery person image ── */}
            <div className="relative flex w-full justify-center lg:w-1/2 lg:justify-end">
              <img
                src="/assets/delivery-hero.png"
                alt="Bookfleet delivery partner"
                className="relative z-10 h-[300px] w-auto object-contain drop-shadow-2xl sm:h-[380px] md:h-[460px] lg:h-[620px]"
              />
              {/* Floating badges — desktop only */}
              <div className="absolute right-4 top-10 z-20 hidden items-center gap-2 rounded-2xl border border-black/8 bg-white px-4 py-2.5 shadow-lg lg:flex">
                <MapPin className="size-4 text-brand" />
                <div>
                  <p className="text-xs font-bold">Pan India</p>
                  <p className="text-xs text-muted-foreground">All major cities</p>
                </div>
              </div>
              <div className="absolute bottom-28 right-2 z-20 hidden items-center gap-2 rounded-2xl border border-black/8 bg-white px-4 py-2.5 shadow-lg lg:flex">
                <Clock className="size-4 text-brand" />
                <div>
                  <p className="text-xs font-bold">Avg pickup time</p>
                  <p className="text-xs text-muted-foreground">~12 min</p>
                </div>
              </div>
            </div>

          </div>

          {/* Fade into next section */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[16] h-32 bg-gradient-to-t from-white to-transparent" />
        </section>

        {/* ── Lottie Animation ── */}
        <section className="relative bg-white" style={{ overflow: "hidden" }}>
          <DotLottieReact
            src="https://lottie.host/ddb91e5c-3d34-42a8-8953-125c4f2355e1/0nU4E1lRYW.lottie"
            loop
            autoplay
            style={{
              width: "100vw",
              height: "clamp(220px, 50vw, 700px)",
              display: "block",
              marginLeft: "calc(50% - 50vw)",
            }}
          />
          {/* Cloud shader overlay — blends sky atmosphere over the animation */}
          <CloudShader
            className="pointer-events-none absolute inset-0 opacity-40 mix-blend-screen"
            speed={0.4}
            count={3}
            cloudColor="#ffffff"
            skyTopColor="#bfdbfe"
            skyBottomColor="#ffffff"
          />
          {/* Gradient overlays */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white to-transparent md:h-24" />
            <div className="absolute inset-y-0 left-0 w-[35%] bg-gradient-to-r from-white via-white to-transparent" />
            <div className="absolute inset-y-0 right-0 w-[35%] bg-gradient-to-l from-white via-white to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent md:h-24" />
          </div>
        </section>

        {/* ── Services ── */}
        <section className="relative overflow-hidden bg-[#f8f9ff] py-24">
          <div className="pointer-events-none absolute -left-40 top-0 size-[600px] rounded-full bg-blue-100/60 blur-[120px]" />
          <div className="pointer-events-none absolute -right-40 bottom-0 size-[500px] rounded-full bg-indigo-100/50 blur-[100px]" />

          <div className="container-page relative z-10">
            <AnimatedContent distance={40} duration={0.7} threshold={0.15}>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-blue-600 shadow-sm">
                    Our Services
                  </span>
                  <h2 className="mt-4 max-w-xl text-3xl font-extrabold text-foreground md:text-5xl">
                    One Platform.{" "}
                    <span className="text-brand">Multiple Delivery Needs.</span>
                  </h2>
                </div>
                <Link
                  to="/services"
                  className="group inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand/25 transition-all hover:opacity-90"
                >
                  View all services
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </AnimatedContent>

            {/* Bento grid */}
            <AnimatedContent distance={40} duration={0.7} delay={0.1} threshold={0.1}>
              <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                {/* Row 1: Featured wide card + tall card */}
                {/* Parcel — wide */}
                <Link to="/services" className="group relative col-span-1 overflow-hidden rounded-3xl sm:col-span-2 lg:col-span-2">
                  <div className="relative h-72 overflow-hidden">
                    <img src="/assets/parcel.png" alt="Parcel Delivery" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                        <Package className="size-3" /> Parcel Delivery
                      </span>
                      <h3 className="mt-2 text-2xl font-extrabold text-white">Fast local delivery for parcels & packages</h3>
                      <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-blue-300 opacity-0 transition-all duration-200 group-hover:opacity-100">
                        Learn more <ArrowRight className="size-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>

                {/* Food — tall */}
                <Link to="/services" className="group relative col-span-1 overflow-hidden rounded-3xl">
                  <div className="relative h-72 overflow-hidden">
                    <img src="/assets/food-delivery.png" alt="Food Delivery" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                        <UtensilsCrossed className="size-3" /> Food Delivery
                      </span>
                      <h3 className="mt-2 text-lg font-extrabold text-white">Restaurants & cloud kitchens</h3>
                      <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-blue-300 opacity-0 transition-all duration-200 group-hover:opacity-100">
                        Learn more <ArrowRight className="size-3" />
                      </span>
                    </div>
                  </div>
                </Link>

                {/* Row 2: 3 equal cards */}
                {/* Medicine */}
                <Link to="/services" className="group relative col-span-1 overflow-hidden rounded-3xl">
                  <div className="relative h-56 overflow-hidden">
                    <img src="/assets/medicine-delivery.png" alt="Medicine Delivery" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                        <Pill className="size-3" /> Medicine Delivery
                      </span>
                      <h3 className="mt-2 text-base font-extrabold text-white">Pharmacies & healthcare</h3>
                      <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-blue-300 opacity-0 transition-all duration-200 group-hover:opacity-100">
                        Learn more <ArrowRight className="size-3" />
                      </span>
                    </div>
                  </div>
                </Link>

                {/* Document */}
                <Link to="/services" className="group relative col-span-1 overflow-hidden rounded-3xl">
                  <div className="relative h-56 overflow-hidden">
                    <img src="/assets/document-delivery.png" alt="Document Delivery" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                        <FileText className="size-3" /> Document Delivery
                      </span>
                      <h3 className="mt-2 text-base font-extrabold text-white">Secure movement of documents</h3>
                      <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-blue-300 opacity-0 transition-all duration-200 group-hover:opacity-100">
                        Learn more <ArrowRight className="size-3" />
                      </span>
                    </div>
                  </div>
                </Link>

                {/* Grocery */}
                <Link to="/services" className="group relative col-span-1 overflow-hidden rounded-3xl">
                  <div className="relative h-56 overflow-hidden">
                    <img src="/assets/grocery-delivery.png" alt="Grocery & Essentials" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                        <ShoppingBag className="size-3" /> Grocery & Essentials
                      </span>
                      <h3 className="mt-2 text-base font-extrabold text-white">Groceries & daily essentials</h3>
                      <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-blue-300 opacity-0 transition-all duration-200 group-hover:opacity-100">
                        Learn more <ArrowRight className="size-3" />
                      </span>
                    </div>
                  </div>
                </Link>

                {/* Row 3: Goods Transportation — full width */}
                <Link to="/services" className="group relative col-span-1 overflow-hidden rounded-3xl sm:col-span-2 lg:col-span-3">
                  <div className="relative h-60 overflow-hidden">
                    <img src="/assets/goods-transportation.png" alt="Goods Transportation" className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />
                    <div className="absolute inset-y-0 left-0 flex flex-col justify-center p-8">
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                        <Truck className="size-3" /> Goods Transportation
                      </span>
                      <h3 className="mt-3 text-2xl font-extrabold text-white md:text-3xl">Move larger items — Auto,<br />Pickup & Mini Truck</h3>
                      <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-sm font-bold text-white opacity-0 transition-all duration-200 group-hover:opacity-100 w-fit">
                        Learn more <ArrowRight className="size-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>

              </div>
            </AnimatedContent>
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
              <AnimatedContent distance={40} duration={0.7} threshold={0.15}>
              <div className="text-center">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">
                  Simple process
                </p>
                <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">How it works</h2>
              </div>
              </AnimatedContent>
              <AnimatedContent distance={50} duration={0.7} delay={0.1} stagger={0.1} threshold={0.1} className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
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
              </AnimatedContent>
            </div>
          </section>

          {/* Divider */}
          <div className="relative mx-auto max-w-[80rem] border-t border-border/40 px-5" />

          {/* Fleet */}
          <section className="relative py-20">
            <div className="container-page">
              <AnimatedContent distance={40} duration={0.7} threshold={0.15}>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">Fleet</p>
                  <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">Choose the Right Vehicle</h2>
                </div>
                <Link to="/services" className="text-sm font-semibold text-brand hover:underline">
                  View fare table →
                </Link>
              </div>
              </AnimatedContent>
              <AnimatedContent distance={50} duration={0.7} delay={0.1} stagger={0.07} threshold={0.1} className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {VEHICLES.map((v) => (
                  <Link
                    key={v.id}
                    to="/"
                    hash="book"
                    className="group block"
                  >
                  <SpotlightCard theme="light" className="flex flex-col group-hover:[--spotlight-card-border:rgba(37,99,235,0.3)]" style={{ padding: '1.25rem', borderRadius: '1rem' }}>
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
                  </SpotlightCard>
                  </Link>
                ))}
              </AnimatedContent>
              <p className="mt-4 text-center text-[11px] text-muted-foreground">
                * Base fares are reference prices. Final fare depends on distance. Prices subject to change without prior notice.
              </p>
            </div>
          </section>
        </div>

        {/* ── Why Bookfleet ── */}
        <section className="bg-ink py-20 text-ink-foreground">
          <div className="container-page">
            <AnimatedContent distance={40} duration={0.7} threshold={0.15}>
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">
                Why Bookfleet
              </p>
              <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">
                Why Choose Bookfleet?
              </h2>
            </div>
            </AnimatedContent>
            <AnimatedContent distance={50} duration={0.7} delay={0.1} stagger={0.08} threshold={0.1} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_FEATURES.map(({ icon: Icon, title, copy }) => (
                <SpotlightCard
                  key={title}
                  theme="dark"
                  className="flex gap-4"
                  style={{ padding: '1.25rem', borderRadius: '1rem' }}
                >
                  <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand/20 ring-1 ring-brand/30">
                    <Icon className="size-5 text-brand" />
                  </div>
                  <div>
                    <h3 className="font-bold">{title}</h3>
                    <p className="mt-0.5 text-sm opacity-60">{copy}</p>
                  </div>
                </SpotlightCard>
              ))}
            </AnimatedContent>
          </div>
        </section>

        {/* ── Business section ── */}
        <section className="container-page py-20">
          <AnimatedContent distance={50} duration={0.8} threshold={0.1}>
          <SpotlightCard theme="light" className="overflow-hidden" style={{ padding: 0, borderRadius: '1.5rem' }}>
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
                    <SpotlightCard
                      key={label}
                      theme="light"
                      className="flex flex-col items-center gap-3 text-center"
                      style={{ padding: '1.25rem', borderRadius: '1rem' }}
                    >
                      <div className="grid size-10 place-items-center rounded-xl bg-brand/10">
                        <Icon className="size-5 text-brand" />
                      </div>
                      <p className="text-xs font-bold">{label}</p>
                    </SpotlightCard>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>
          </AnimatedContent>
        </section>

        {/* ── Delivery partner CTA ── */}
        <section className="bg-muted/40 py-16">
          <div className="container-page grid items-center gap-8 lg:grid-cols-2">
            <AnimatedContent distance={50} duration={0.8} direction="horizontal" threshold={0.15}>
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
                  href="https://play.google.com/store/apps/details?id=com.ridezipto.partner"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-bold transition-colors hover:bg-muted"
                >
                  Download Partner App
                </a>
              </div>
            </div>
            </AnimatedContent>
            <AnimatedContent distance={50} duration={0.8} direction="horizontal" reverse threshold={0.15} className="hidden gap-4 lg:grid lg:grid-cols-3">
              {[
                { icon: Clock, label: "Flexible Working" },
                { icon: IndianRupee, label: "Earnings Tracking" },
                { icon: Smartphone, label: "Digital Onboarding" },
              ].map(({ icon: Icon, label }) => (
                <SpotlightCard
                  key={label}
                  theme="light"
                  className="flex flex-col items-center gap-3 text-center"
                  style={{ padding: '1.25rem', borderRadius: '1rem' }}
                >
                  <div className="grid size-10 place-items-center rounded-xl bg-brand/10">
                    <Icon className="size-5 text-brand" />
                  </div>
                  <p className="text-xs font-bold">{label}</p>
                </SpotlightCard>
              ))}
            </AnimatedContent>
          </div>
        </section>

        {/* ── App download ── */}
        <section className="relative overflow-hidden text-white">
          {/* Background illustration */}
          <img
            src="/assets/app-section-bg.png"
            alt=""
            aria-hidden
            className="absolute inset-0 size-full object-cover object-center"
          />
          {/* Dark overlay so text stays readable */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-black/20" />

          <div className="container-page relative z-10 py-20">
            <AnimatedContent distance={50} duration={0.8} threshold={0.15}>
              <div className="max-w-lg">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-blue-400">
                  Mobile app
                </p>
                <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">Prefer the App?</h2>
                <p className="mt-3 max-w-md text-base text-white/60">
                  Get the complete Bookfleet experience with easier booking, live tracking and
                  order management on your phone.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <AppStoreLink />
                  <PlayStoreLink />
                </div>
              </div>
            </AnimatedContent>
          </div>
        </section>

        {/* ── Sticky mobile CTA spacer ── */}
        <div className="h-16 md:hidden" />
      </main>

      {/* Sticky bottom CTA — mobile only */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-white/95 px-4 pb-5 pt-3 backdrop-blur-md md:hidden">
        <button
          onClick={handleBook}
          className="group flex w-full items-center justify-center gap-2.5 rounded-2xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition-opacity active:opacity-80"
        >
          Book a Delivery
          <span className="grid size-7 place-items-center rounded-xl bg-white/20 transition-transform duration-200 group-hover:translate-x-0.5">
            <ArrowRight className="size-3.5" />
          </span>
        </button>
      </div>

      <SiteFooter />
      {showAppModal && <AppDownloadModal type="customer" onClose={() => setShowAppModal(false)} />}
      {showPartnerModal && <AppDownloadModal type="partner" onClose={() => setShowPartnerModal(false)} />}
    </div>
  );
}

function AppStoreLink() {
  return (
    <a
      href="https://apps.apple.com/in/app/bookfleet/id6777178625"
      target="_blank"
      rel="noopener noreferrer"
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
      href="https://play.google.com/store/apps/details?id=com.ridezipto.customer"
      target="_blank"
      rel="noopener noreferrer"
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
