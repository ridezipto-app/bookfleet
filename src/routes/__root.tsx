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
    url: "https://bookfleet.in",
    logo: {
      "@type": "ImageObject",
      url: "https://bookfleet.in/favicon.ico",
    },
    description:
      "Bookfleet is a technology-driven hyperlocal logistics platform. Fast, reliable and affordable intra-city delivery for individuals and businesses.",
    areaServed: "IN",
    contactPoint: {
      "@type": "ContactPoint",
      email: "contact@bookfleet.in",
      contactType: "customer service",
      availableLanguage: ["English", "Hindi"],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://bookfleet.in/#website",
    name: "Bookfleet",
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
    "@type": "ItemList",
    name: "Bookfleet site navigation",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Delivery Services",
        url: "https://bookfleet.in/services",
        description: "Parcel, food, medicine, document and goods delivery — all on one platform.",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Business Delivery",
        url: "https://bookfleet.in/business",
        description: "On-demand logistics for restaurants, retailers, MSMEs and local businesses.",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Track Your Order",
        url: "https://bookfleet.in/track",
        description: "Live delivery status from booking to doorstep.",
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Become a Delivery Partner",
        url: "https://bookfleet.in/partner",
        description: "Join Bookfleet as a delivery partner with your own vehicle.",
      },
      {
        "@type": "ListItem",
        position: 5,
        name: "Support",
        url: "https://bookfleet.in/contact",
        description: "Reach Bookfleet support for delivery queries and business enquiries.",
      },
    ],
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
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <Toaster />
    </QueryClientProvider>
  );
}
