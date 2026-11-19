import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Twitter, Facebook } from "lucide-react";
import { Truck } from "lucide-react";

const SOCIAL = [
  {
    label: "Instagram",
    href: "https://instagram.com/bookfleet",
    icon: Instagram,
  },
  {
    label: "Twitter / X",
    href: "https://twitter.com/bookfleet",
    icon: Twitter,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/bookfleet",
    icon: Linkedin,
  },
  {
    label: "Facebook",
    href: "https://facebook.com/bookfleet",
    icon: Facebook,
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-6">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-brand shadow-sm shadow-brand/30">
              <Truck className="size-5 text-white" />
            </span>
            <span className="font-display text-xl font-extrabold">Bookfleet</span>
          </div>
          <p className="mt-2 text-sm font-semibold text-brand">Move Anything. Anytime.</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed opacity-55">
            Fast, reliable and affordable intra-city delivery for individuals and businesses across India.
          </p>

          {/* Social icons */}
          <div className="mt-5 flex gap-2.5">
            {SOCIAL.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid size-9 place-items-center rounded-xl border border-ink-foreground/15 text-ink-foreground/60 transition-all hover:border-brand/50 hover:bg-brand/10 hover:text-brand"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>

          {/* App store buttons */}
          <div className="mt-5 flex flex-col gap-2">
            <a
              href="#"
              aria-label="Download on the App Store"
              className="inline-flex w-fit items-center gap-2.5 rounded-xl border border-ink-foreground/15 px-4 py-2.5 text-ink-foreground transition-all hover:border-ink-foreground/30 hover:bg-ink-foreground/5"
            >
              <svg viewBox="0 0 24 24" className="size-5 shrink-0 fill-current" aria-hidden="true">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <div className="text-left leading-tight">
                <p className="text-[9px] opacity-55">Download on the</p>
                <p className="text-xs font-bold">App Store</p>
              </div>
            </a>
            <a
              href="#"
              aria-label="Get it on Google Play"
              className="inline-flex w-fit items-center gap-2.5 rounded-xl border border-ink-foreground/15 px-4 py-2.5 text-ink-foreground transition-all hover:border-ink-foreground/30 hover:bg-ink-foreground/5"
            >
              <svg viewBox="0 0 24 24" className="size-5 shrink-0 fill-current" aria-hidden="true">
                <path d="M3 20.5v-17c0-.59.34-1.11.84-1.35L13.69 12 3.84 21.85C3.34 21.61 3 21.09 3 20.5zm13.81-5.38L6.05 21.34l8.49-8.49 2.27 2.27zM20.16 10.81c.34.27.59.69.59 1.19s-.22.9-.57 1.18l-2.29 1.32-2.5-2.5 2.5-2.5 2.27 1.31zM6.05 2.66l10.76 6.22-2.27 2.27-8.49-8.49z" />
              </svg>
              <div className="text-left leading-tight">
                <p className="text-[9px] opacity-55">Get it on</p>
                <p className="text-xs font-bold">Google Play</p>
              </div>
            </a>
          </div>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest opacity-50">Company</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {[
              { to: "/services" as const, label: "About Us" },
              { to: "/services" as const, label: "Careers" },
              { to: "/contact" as const, label: "Press & Media" },
              { to: "/contact" as const, label: "Contact" },
            ].map((item) => (
              <li key={item.label}>
                <Link to={item.to} className="opacity-65 transition-opacity hover:opacity-100">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest opacity-50">Services</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {[
              { to: "/services" as const, label: "Parcel Delivery" },
              { to: "/services" as const, label: "Business Delivery" },
              { to: "/services" as const, label: "Goods Transport" },
              { to: "/packers-and-movers" as const, label: "Packers & Movers" },
              { to: "/services" as const, label: "Intercity Delivery" },
            ].map((item) => (
              <li key={item.label}>
                <Link to={item.to} className="opacity-65 transition-opacity hover:opacity-100">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Partners */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest opacity-50">Partners</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {[
              { to: "/partner" as const, label: "Become a Driver" },
              { to: "/partner" as const, label: "Attach Your Vehicle" },
              { to: "/partner" as const, label: "Partner Benefits" },
              { to: "/contact" as const, label: "Business Partnership" },
            ].map((item) => (
              <li key={item.label}>
                <Link to={item.to} className="opacity-65 transition-opacity hover:opacity-100">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest opacity-50">Support</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {[
              { to: "/track" as const, label: "Track Order" },
              { to: "/contact" as const, label: "Help & FAQs" },
              { to: "/terms-and-conditions" as const, label: "Terms & Conditions" },
              { to: "/contact" as const, label: "Privacy Policy" },
              { to: "/contact" as const, label: "Refund Policy" },
            ].map((item) => (
              <li key={item.label}>
                <Link to={item.to} className="opacity-65 transition-opacity hover:opacity-100">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-widest opacity-50">Reach us</h3>
            <a
              href="mailto:support@bookfleet.in"
              className="block text-sm opacity-65 transition-opacity hover:text-brand hover:opacity-100"
            >
              support@bookfleet.in
            </a>
            <p className="text-sm opacity-65">1800-000-0000 (toll free)</p>
          </div>
        </div>

        {/* Legal */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest opacity-50">Legal</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link to="/privacy-policy" className="opacity-65 transition-opacity hover:opacity-100">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms-and-conditions" className="opacity-65 transition-opacity hover:opacity-100">
                Terms &amp; Conditions
              </Link>
            </li>
            <li>
              <Link to="/cancellation-refund" className="opacity-65 transition-opacity hover:opacity-100">
                Cancellation &amp; Refund
              </Link>
            </li>
            <li>
              <Link to="/data-deletion-policy" className="opacity-65 transition-opacity hover:opacity-100">
                Data Deletion Policy
              </Link>
            </li>
            <li>
              <Link to="/prohibited-items" className="opacity-65 transition-opacity hover:opacity-100">
                Prohibited Items
              </Link>
            </li>
            <li>
              <Link to="/rider-terms" className="opacity-65 transition-opacity hover:opacity-100">
                Delivery Partner Agreement
              </Link>
            </li>
            <li>
              <Link to="/rider-privacy-policy" className="opacity-65 transition-opacity hover:opacity-100">
                Rider Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/rider-terms-conditions" className="opacity-65 transition-opacity hover:opacity-100">
                Rider Terms &amp; Conditions
              </Link>
            </li>
            <li>
              <Link to="/rider-data-deletion" className="opacity-65 transition-opacity hover:opacity-100">
                Rider Data Deletion
              </Link>
            </li>
            <li>
              <Link
                to="/delete-account"
                className="font-semibold text-red-400 opacity-90 transition-opacity hover:opacity-100"
              >
                Delete Account
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-ink-foreground/10">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-5 sm:flex-row">
          <p className="text-xs opacity-45">
            © {new Date().getFullYear()} Bookfleet Technologies Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5 text-xs opacity-45">
            <Link to="/privacy-policy" className="hover:opacity-100 transition-opacity">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="hover:opacity-100 transition-opacity">Terms of Service</Link>
            <Link to="/contact" className="hover:opacity-100 transition-opacity">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
