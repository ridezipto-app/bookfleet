import { Link, useNavigate } from "@tanstack/react-router";
import { motion, useScroll } from "motion/react";
import { useAuth } from "@/lib/auth-context";
import {
  ArrowRight,
  Box,
  Building2,
  HeadphonesIcon,
  MapPin,
  Menu,
  Navigation2,
  PackageOpen,
  UserCheck,
  X,
} from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  {
    to: "/services",
    label: "Services",
    sub: "Delivery solutions for every need",
    icon: Box,
  },
  {
    to: "/packers-and-movers",
    label: "Packers & Movers",
    sub: "Home and office relocation",
    icon: PackageOpen,
  },
  {
    to: "/track",
    label: "Track Order",
    sub: "Live delivery tracking",
    icon: Navigation2,
  },
  {
    to: "/partner",
    label: "Drive with us",
    sub: "Become a delivery partner",
    icon: UserCheck,
  },
  {
    to: "/business",
    label: "Business",
    sub: "Logistics for your company",
    icon: Building2,
  },
  {
    to: "/contact",
    label: "Contact",
    sub: "Get in touch with us",
    icon: HeadphonesIcon,
  },
] as const;

interface SiteHeaderProps {
  overlay?: boolean;
}

export function SiteHeader({ overlay = false }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const [announcementDismissed, setAnnouncementDismissed] = useState(false);
  const { scrollYProgress } = useScroll();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleBookNow = () => {
    if (user) { navigate({ to: "/book" }); }
    else { navigate({ to: "/login", search: { redirect: "/book" } }); }
    setOpen(false);
  };

  return (
    <>
      <div className={overlay ? "fixed top-0 left-0 right-0 z-50 w-full" : "sticky top-0 z-50"}>
        {/* Announcement bar */}
        {!announcementDismissed && (
          <div className="relative bg-brand py-2 text-center text-xs text-white">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <MapPin className="size-3.5" />
              <span>
                <span className="font-bold">New:</span> Bookfleet now live Pan India —{" "}
                <Link to="/services" className="font-bold underline-offset-2 hover:underline">
                  Explore →
                </Link>
              </span>
            </span>
            <button
              onClick={() => setAnnouncementDismissed(true)}
              aria-label="Dismiss"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-0.5 text-white/60 transition-colors hover:text-white"
            >
              <X className="size-3.5" />
            </button>
          </div>
        )}

        {/* Floating pill navbar */}
        <div className="px-4 py-3">
          <div className="mx-auto max-w-[80rem]">
            <header className="relative flex items-center justify-between gap-6 overflow-hidden rounded-2xl border border-white/30 bg-white/80 px-6 py-3 shadow-[0_4px_24px_-6px_rgba(0,0,0,0.12)] backdrop-blur-md">
              {/* Scroll progress bar along the bottom of the pill */}
              <motion.div
                className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gradient-to-r from-blue-300 via-blue-500 to-blue-700"
                style={{ scaleX: scrollYProgress }}
              />
              {/* Logo */}
              <Link to="/" className="flex shrink-0 items-center">
                <BookfleetLogo className="h-8 w-auto" />
              </Link>

              {/* Desktop nav */}
              <nav className="hidden flex-1 items-center justify-center gap-7 md:flex">
                {NAV_LINKS.map((l) => (
                  <Link
                    key={l.to}
                    to={l.to}
                    className="text-sm font-semibold text-foreground/70 transition-colors hover:text-foreground"
                    activeProps={{ className: "!text-foreground" }}
                  >
                    {l.label}
                  </Link>
                ))}
              </nav>

              {/* CTA + mobile toggle */}
              <div className="flex shrink-0 items-center gap-2">
                <button
                  onClick={handleBookNow}
                  className="group hidden items-center gap-2 rounded-full bg-blue-600 py-2 pl-5 pr-2 text-sm font-bold text-white transition-opacity hover:opacity-90 sm:flex"
                >
                  Book now
                  <span className="grid size-7 place-items-center rounded-full bg-white/20 transition-transform duration-200 group-hover:translate-x-1">
                    <ArrowRight className="size-3.5 text-white" />
                  </span>
                </button>

                <button
                  className="grid size-12 place-items-center rounded-2xl bg-white shadow-[0_2px_12px_rgba(0,0,0,0.10)] transition-all hover:shadow-[0_4px_16px_rgba(0,0,0,0.14)] active:scale-95 md:hidden"
                  onClick={() => setOpen(true)}
                  aria-label="Open menu"
                >
                  <Menu className="size-5 text-foreground" />
                </button>
              </div>
            </header>
          </div>
        </div>
      </div>

      {/* ── Full-screen sidebar drawer ── */}
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-[60] bg-black/30 backdrop-blur-sm md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Drawer panel */}
      <div
        className={`fixed inset-y-0 right-0 z-[70] flex w-full max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-2">
          <Link to="/" onClick={() => setOpen(false)} className="flex items-center">
            <BookfleetLogo className="h-8 w-auto" />
          </Link>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
            Navigate
          </p>
          <p className="mb-8 text-sm leading-relaxed text-muted-foreground">
            Fast, reliable and affordable intra-city delivery — bike to mini truck. Live tracking included.
          </p>

          <nav className="space-y-1">
            {NAV_LINKS.map(({ to, label, sub, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className="flex items-center gap-4 rounded-2xl px-3 py-3.5 transition-colors hover:bg-muted/60"
                activeProps={{ className: "!bg-brand/8" }}
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl border border-border bg-background">
                  <Icon className="size-5 text-foreground" />
                </span>
                <div>
                  <p className="text-sm font-bold text-foreground">{label}</p>
                  <p className="text-xs text-muted-foreground">{sub}</p>
                </div>
              </Link>
            ))}
          </nav>
        </div>

        {/* Drawer footer — Book now CTA */}
        <div className="border-t border-border px-6 py-5">
          <button
            onClick={handleBookNow}
            className="flex w-full items-center justify-center gap-2.5 rounded-full bg-blue-600 py-3.5 pl-6 pr-3 text-sm font-bold text-white transition-opacity hover:opacity-85"
          >
            Book a Delivery
            <span className="grid size-8 place-items-center rounded-full bg-white/20">
              <ArrowRight className="size-4 text-white" />
            </span>
          </button>
        </div>
      </div>
    </>
  );
}

function BookfleetLogo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 320 72"
      className={className}
      aria-label="Bookfleet"
    >
      {/* Three cascading chevrons */}
      {/* Chevron 1 — lightest */}
      <path
        d="M18 14 L34 36 L18 58"
        fill="none"
        stroke="#93C5FD"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Chevron 2 — medium */}
      <path
        d="M32 14 L48 36 L32 58"
        fill="none"
        stroke="#3B82F6"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Chevron 3 — darkest */}
      <path
        d="M46 14 L62 36 L46 58"
        fill="none"
        stroke="#1D4ED8"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* "book" in dark */}
      <text
        x="76"
        y="52"
        fontFamily="Geist, ui-sans-serif, system-ui, sans-serif"
        fontWeight="800"
        fontSize="44"
        fill="#111827"
        fontStyle="italic"
      >
        book
      </text>
      {/* "fleet" in blue */}
      <text
        x="182"
        y="52"
        fontFamily="Geist, ui-sans-serif, system-ui, sans-serif"
        fontWeight="800"
        fontSize="44"
        fill="#1D4ED8"
        fontStyle="italic"
      >
        fleet
      </text>
    </svg>
  );
}
