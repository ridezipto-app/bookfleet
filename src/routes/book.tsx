import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BookingWidget } from "@/components/booking-widget";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "Book a Delivery | Bookfleet" },
      {
        name: "description",
        content:
          "Book a delivery with Bookfleet. Choose your vehicle, enter pickup and drop addresses, and get a live fare estimate instantly.",
      },
      { property: "og:title", content: "Book a Delivery | Bookfleet" },
    ],
  }),
  component: BookPage,
});

function BookPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="container-page max-w-lg py-10">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Back to Home
        </Link>

        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">
            Delivery Booking
          </p>
          <h1 className="mt-1 text-3xl font-extrabold">Book a Delivery</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Enter your pickup and drop addresses, pick a vehicle and get an instant fare estimate.
          </p>
        </div>

        <BookingWidget />
      </main>
      <SiteFooter />
    </div>
  );
}
