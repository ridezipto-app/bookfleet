import { Link, useNavigate } from "@tanstack/react-router";
import { LineBeams } from "@/components/ui/line-beams";
import { Phone } from "lucide-react";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";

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
  const navigate = useNavigate();
  return (
    <>
      {/* ── Callback CTA ── */}
      <section className="relative overflow-hidden py-16">
        {/* Background illustration */}
        <img
          src="/assets/callback-bg.png"
          alt=""
          aria-hidden
          className="absolute inset-0 size-full object-cover object-left"
        />
        {/* White fade from right so text side is clean */}
        <div className="absolute inset-0 bg-gradient-to-l from-white via-white/95 to-white/40" />

        <div className="container-page relative z-10">
          <p className="mb-8 text-center text-xs font-black uppercase tracking-[0.25em] text-slate-400">
            For any more query
          </p>
          <h2 className="mb-8 text-center text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
            Have a question?{" "}
            <em className="not-italic text-blue-600" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: "italic" }}>
              Let's talk.
            </em>
          </h2>
          <div className="flex justify-end">
            <div className="w-full max-w-lg rounded-2xl border border-slate-100 bg-white/80 p-10 shadow-sm backdrop-blur-sm">
              <p className="text-base leading-relaxed text-slate-500">
                Reach out to us today to know more about our services and get the best logistics solutions tailored to your business needs. Our expert team is ready to help.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <InteractiveHoverButton
                  onClick={() => navigate({ to: "/contact" })}
                  className="rounded-xl bg-blue-600 border-blue-600/30 py-3 text-sm font-bold uppercase tracking-widest text-white shadow-md shadow-blue-600/20"
                  dotColor="#ffffff"
                  revealBg="#2563eb"
                  revealText="#ffffff"
                >
                  Request Callback
                </InteractiveHoverButton>
                <a
                  href="tel:+919090029996"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition-colors hover:text-blue-600"
                >
                  <Phone className="size-4" />
                  +91 9090029996
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative isolate overflow-hidden bg-[#0d0d0d] text-white">
      <LineBeams beamColor="#3b82f6" duration={2} />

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
    </>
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
