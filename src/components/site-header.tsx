import { Link, useNavigate } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth-context";
import { LogOut, MapPin, User, X } from "lucide-react";
import { useRef, useState } from "react";
import { CardNav, type CardNavItem } from "@/components/ui/card-nav";
import { PulsatingButton } from "@/components/ui/pulsating-button";
import { AppDownloadModal } from "@/components/app-download-modal";

// Adapter: CardNav passes `href`, TanStack Router Link expects `to`
function AppLink({ href, ...rest }: { href?: string; [k: string]: unknown }) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return <Link to={(href ?? "/") as string} {...(rest as any)} />;
}

const CARD_NAV_ITEMS: CardNavItem[] = [
  {
    label: "Services",
    description: "Delivery solutions for every need",
    links: [
      { label: "All services", href: "/services" },
      { label: "Book a delivery", href: "/login" },
    ],
  },
  {
    label: "Track Order",
    description: "Live delivery tracking",
    links: [
      { label: "Track your delivery", href: "/track" },
    ],
  },
  {
    label: "Drive with us",
    description: "Become a delivery partner",
    links: [
      { label: "Partner registration", href: "/partner" },
      { label: "Partner onboarding", href: "/partner-onboarding" },
    ],
  },
  {
    label: "Business",
    description: "Logistics for your company",
    links: [
      { label: "Business solutions", href: "/business" },
      { label: "Contact sales", href: "/contact" },
    ],
  },
  {
    label: "Contact",
    description: "Get in touch with us",
    links: [
      { label: "Support & help", href: "/contact" },
    ],
  },
];

interface SiteHeaderProps {
  overlay?: boolean;
}

export function SiteHeader({ overlay = false }: SiteHeaderProps) {
  const [announcementDismissed, setAnnouncementDismissed] = useState(false);
  const [showAppModal, setShowAppModal] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleBookNow = (e: React.MouseEvent) => {
    e.preventDefault();
    if (user) { navigate({ to: "/book" }); }
    else { setShowAppModal(true); }
  };

  return (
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

      {/* CardNav */}
      <div className="px-4 py-3">
        <CardNav
          logo={<BookfleetLogo className="h-7 w-auto" />}
          logoAlt="Bookfleet"
          logoHref="/"
          items={CARD_NAV_ITEMS}
          ctaNode={
            <div className="flex items-center gap-2">
              {user && (
                <div ref={userMenuRef} className="relative">
                  <button
                    onClick={() => setUserMenuOpen((v) => !v)}
                    className="flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-sm font-semibold transition-colors hover:bg-muted"
                  >
                    <User className="size-3.5 text-muted-foreground" />
                    <span className="max-w-[80px] truncate">{user.name ?? user.phone}</span>
                  </button>
                  {userMenuOpen && (
                    <div className="absolute right-0 top-full mt-1 w-44 rounded-xl border border-border bg-background shadow-lg">
                      <Link
                        to="/track"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-muted"
                      >
                        My Orders
                      </Link>
                      <button
                        onClick={() => { logout(); setUserMenuOpen(false); }}
                        className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
                      >
                        <LogOut className="size-3.5" /> Sign Out
                      </button>
                    </div>
                  )}
                </div>
              )}
              <PulsatingButton
                onClick={handleBookNow}
                className="rounded-full bg-black px-5 py-2 text-sm font-bold text-white"
                pulseColor="rgba(0,0,0,0.5)"
                duration="1.8s"
              >
                Book now
              </PulsatingButton>
            </div>
          }
          theme="light"
          surface="glass"
          openOn="click"
          cardEffect="rise"
          maxWidth={1280}
          linkComponent={AppLink}
        />
      </div>
      {showAppModal && <AppDownloadModal type="customer" onClose={() => setShowAppModal(false)} />}
    </div>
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
