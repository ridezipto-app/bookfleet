import { Link } from "@tanstack/react-router";
import { LineBeams } from "@/components/ui/line-beams";

const LINKS = {
  Pages: [
    { to: "/" as const, label: "Home" },
    { to: "/services" as const, label: "Services" },
    { to: "/packers-and-movers" as const, label: "Packers & Movers" },
    { to: "/business" as const, label: "Business" },
    { to: "/track" as const, label: "Track Order" },
    { to: "/contact" as const, label: "Contact" },
  ],
  Socials: [
    { href: "https://instagram.com/bookfleet", label: "Instagram" },
    { href: "https://twitter.com/bookfleet", label: "Twitter / X" },
    { href: "https://linkedin.com/company/bookfleet", label: "LinkedIn" },
    { href: "https://facebook.com/bookfleet", label: "Facebook" },
  ],
  Legal: [
    { to: "/privacy-policy" as const, label: "Privacy Policy" },
    { to: "/terms-and-conditions" as const, label: "Terms of Service" },
    { to: "/cancellation-refund" as const, label: "Cancellation & Refund" },
    { to: "/prohibited-items" as const, label: "Prohibited Items" },
    { to: "/data-deletion-policy" as const, label: "Data Deletion" },
  ],
  Partners: [
    { to: "/partner" as const, label: "Become a Driver" },
    { to: "/partner-onboarding" as const, label: "Partner Onboarding" },
    { to: "/rider-terms" as const, label: "Partner Agreement" },
    { to: "/rider-privacy-policy" as const, label: "Rider Privacy" },
    { to: "/delete-account" as const, label: "Delete Account" },
  ],
};

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#0d0d0d] text-white">
      <LineBeams beamColor="#f08a3c" duration={2} />

      {/* Top section */}
      <div className="container-page relative z-10 pt-16 pb-12">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-20">

          {/* Brand col */}
          <div className="shrink-0 lg:w-56">
            <BookfleetLogo className="h-9 w-auto" />
            <p className="mt-4 text-sm leading-relaxed text-white/40">
              Fast, reliable and affordable intra-city delivery for individuals and businesses across India.
            </p>
            <div className="mt-6 space-y-1">
              <a href="mailto:support@bookfleet.in" className="block text-sm text-white/50 transition-colors hover:text-white">
                support@bookfleet.in
              </a>
              <a href="tel:+919090029996" className="block text-sm text-white/50 transition-colors hover:text-white">
                +91 9090029996
              </a>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid flex-1 grid-cols-2 gap-8 sm:grid-cols-4">
            {Object.entries(LINKS).map(([heading, items]) => (
              <div key={heading}>
                <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-white/35">
                  {heading}
                </h3>
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li key={item.label}>
                      {"href" in item ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-white/55 transition-colors hover:text-white"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          to={item.to}
                          className="text-sm text-white/55 transition-colors hover:text-white"
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-8 sm:flex-row">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} Bookfleet Technologies Pvt. Ltd. All rights reserved.
          </p>
          <p className="text-xs text-white/30">Made with ❤️ in India</p>
        </div>
      </div>

      {/* Giant watermark */}
      <div className="pointer-events-none select-none overflow-hidden text-center" aria-hidden>
        <p
          className="whitespace-nowrap text-[20vw] font-black leading-none tracking-tighter text-white/[0.04]"
        >
          bookfleet
        </p>
      </div>

    </footer>
  );
}

function BookfleetLogo({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 72" className={className} aria-label="Bookfleet">
      <path d="M18 14 L34 36 L18 58" fill="none" stroke="#93C5FD" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M32 14 L48 36 L32 58" fill="none" stroke="#3B82F6" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M46 14 L62 36 L46 58" fill="none" stroke="#1D4ED8" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <text x="76" y="52" fontFamily="Geist, ui-sans-serif, system-ui, sans-serif" fontWeight="800" fontSize="44" fill="#ffffff" fontStyle="italic">book</text>
      <text x="182" y="52" fontFamily="Geist, ui-sans-serif, system-ui, sans-serif" fontWeight="800" fontSize="44" fill="#93C5FD" fontStyle="italic">fleet</text>
    </svg>
  );
}
