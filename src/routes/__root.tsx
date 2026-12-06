import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster } from "@/components/ui/sonner";
import { PageSkeleton } from "@/components/skeleton";
import { AuthProvider } from "@/lib/auth-context";
import { AuthModal } from "@/components/auth-modal";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Bookfleet — Move Anything. Anytime." },
      {
        name: "description",
        content:
          "Fast, reliable and affordable intra-city delivery for individuals and businesses. Book a delivery partner in minutes.",
      },
      { property: "og:title", content: "Bookfleet — Move Anything. Anytime." },
      {
        property: "og:description",
        content:
          "Fast, reliable and affordable intra-city delivery. Bike to Mini Truck. Live tracking included.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@Lovable" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800;900&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/favicon.svg" },
      { rel: "sitemap", type: "application/xml", href: "/sitemap.xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  pendingComponent: PageSkeleton,
  pendingMs: 300,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

const STRUCTURED_DATA = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://bookfleet.in/#organization",
    name: "Bookfleet",
    alternateName: "Bookfleet Delivery",
    url: "https://bookfleet.in",
    logo: {
      "@type": "ImageObject",
      "@id": "https://bookfleet.in/#logo",
      url: "https://bookfleet.in/favicon.svg",
      contentUrl: "https://bookfleet.in/favicon.svg",
      width: 1024,
      height: 1024,
      caption: "Bookfleet",
    },
    image: { "@id": "https://bookfleet.in/#logo" },
    description:
      "Bookfleet is a technology-driven hyperlocal logistics platform. Fast, reliable and affordable intra-city delivery for individuals and businesses.",
    areaServed: "IN",
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91-9090029996",
        email: "support@bookfleet.in",
        contactType: "customer service",
        availableLanguage: ["English", "Hindi"],
        areaServed: "IN",
      },
    ],
    sameAs: [
      "https://instagram.com/bookfleet",
      "https://twitter.com/bookfleet",
      "https://linkedin.com/company/bookfleet",
      "https://facebook.com/bookfleet",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://bookfleet.in/#website",
    name: "Bookfleet",
    alternateName: "Bookfleet — Move Anything. Anytime.",
    url: "https://bookfleet.in",
    publisher: { "@id": "https://bookfleet.in/#organization" },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://bookfleet.in/track?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://bookfleet.in/#webpage",
    url: "https://bookfleet.in",
    name: "Bookfleet — Move Anything. Anytime.",
    isPartOf: { "@id": "https://bookfleet.in/#website" },
    about: { "@id": "https://bookfleet.in/#organization" },
    description:
      "Fast, reliable and affordable intra-city delivery for individuals and businesses. Book a delivery partner in minutes — bike to mini truck.",
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://bookfleet.in" }],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "SiteNavigationElement",
    "@id": "https://bookfleet.in/#sitenavigation",
    name: "Bookfleet site navigation",
    url: "https://bookfleet.in",
    hasPart: [
      {
        "@type": "SiteNavigationElement",
        name: "Book a Delivery",
        description: "Book a verified delivery partner in minutes — bike, scooty, auto, pickup or mini truck.",
        url: "https://bookfleet.in/book",
      },
      {
        "@type": "SiteNavigationElement",
        name: "Delivery Services",
        description: "Parcel, food, medicine, document and goods delivery — all on one platform.",
        url: "https://bookfleet.in/services",
      },
      {
        "@type": "SiteNavigationElement",
        name: "Business Delivery",
        description: "On-demand logistics for restaurants, retailers, MSMEs and local businesses.",
        url: "https://bookfleet.in/business",
      },
      {
        "@type": "SiteNavigationElement",
        name: "Packers & Movers",
        description: "Professional home and office relocation services across India.",
        url: "https://bookfleet.in/packers-and-movers",
      },
      {
        "@type": "SiteNavigationElement",
        name: "Track Your Order",
        description: "Live delivery status from pickup to doorstep.",
        url: "https://bookfleet.in/track",
      },
      {
        "@type": "SiteNavigationElement",
        name: "Become a Delivery Partner",
        description: "Join Bookfleet as a delivery partner with your own vehicle. Flexible working hours.",
        url: "https://bookfleet.in/partner",
      },
      {
        "@type": "SiteNavigationElement",
        name: "Contact & Support",
        description: "Reach Bookfleet support for delivery queries and business enquiries.",
        url: "https://bookfleet.in/contact",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://bookfleet.in/#localbusiness",
    name: "Bookfleet",
    image: "https://bookfleet.in/favicon.svg",
    url: "https://bookfleet.in",
    telephone: "+91-9090029996",
    email: "support@bookfleet.in",
    priceRange: "₹",
    areaServed: { "@type": "Country", name: "India" },
    description:
      "India's fast, reliable and affordable intra-city delivery platform. Book a bike, scooty, auto, pickup or mini truck for your delivery in minutes.",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
  },
];

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Outlet />
        <AuthModal />
        <Toaster />
      </AuthProvider>
    </QueryClientProvider>
  );
}
