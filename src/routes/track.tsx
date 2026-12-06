import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Calendar,
  Loader2,
  MapPin,
  Package,
  Route as RouteIcon,
  Search,
  Truck,
  User,
  Wallet,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/api";
import SpotlightCard from "@/components/ui/spotlight-card";

export const Route = createFileRoute("/track")({
  head: () => ({
    meta: [
      { title: "Track Your Delivery | Bookfleet" },
      {
        name: "description",
        content:
          "Track your Bookfleet delivery in real time. Enter your booking ID or registered mobile number to see live status.",
      },
      { property: "og:title", content: "Track Your Delivery | Bookfleet" },
      {
        property: "og:description",
        content: "Live delivery status — from booking to doorstep.",
      },
    ],
  }),
  component: TrackPage,
});

type BookingStatus =
  | "pending"
  | "searching"
  | "driver_assigned"
  | "driver_arriving"
  | "picked_up"
  | "in_transit"
  | "delivered"
  | "cancelled";

interface Booking {
  id: string;
  status: BookingStatus;
  pickup_address: string;
  drop_address: string;
  vehicle_type: string;
  estimated_fare: number;
  final_fare?: number;
  created_at: string;
  driver?: { name?: string; phone?: string };
}

const STAGES: Array<{ key: BookingStatus; icon: typeof User; label: string }> = [
  { key: "searching",       icon: Search,  label: "Searching" },
  { key: "driver_assigned", icon: User,    label: "Driver Assigned" },
  { key: "driver_arriving", icon: Truck,   label: "Arriving" },
  { key: "picked_up",       icon: Package, label: "Picked Up" },
  { key: "in_transit",      icon: Truck,   label: "On the Way" },
  { key: "delivered",       icon: Package, label: "Delivered" },
];

const STATUS_ORDER: BookingStatus[] = [
  "pending", "searching", "driver_assigned", "driver_arriving", "picked_up", "in_transit", "delivered",
];

function statusIndex(status: BookingStatus) {
  const idx = STATUS_ORDER.indexOf(status);
  return idx === -1 ? 0 : idx;
}

function formatVehicle(type: string) {
  return type.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function BookingCard({ booking, onCancel }: { booking: Booking; onCancel: (id: string) => void }) {
  const stageIdx = statusIndex(booking.status);
  const isCancelled = booking.status === "cancelled";
  const isActive = !isCancelled && booking.status !== "delivered";
  const [cancelling, setCancelling] = useState(false);

  const handleCancel = async () => {
    if (!confirm("Cancel this booking?")) return;
    setCancelling(true);
    try {
      await api.put(`/booking/${booking.id}/cancel`, { reason: "Customer cancelled via website" });
      toast.success("Booking cancelled");
      onCancel(booking.id);
    } catch (e: any) {
      toast.error(e?.message ?? "Could not cancel booking");
    } finally {
      setCancelling(false);
    }
  };

  return (
    <SpotlightCard theme="light" style={{ padding: "1.5rem", borderRadius: "1rem" }}>
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold">{booking.id}</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {formatVehicle(booking.vehicle_type)}
          </p>
        </div>
        <span
          className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
            isCancelled
              ? "bg-red-100 text-red-600"
              : booking.status === "delivered"
              ? "bg-green-100 text-green-700"
              : "bg-brand/10 text-brand"
          }`}
        >
          {booking.status.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
        </span>
      </div>

      {/* Progress stepper */}
      {!isCancelled && (
        <div className="mt-7 overflow-x-auto">
          <div className="flex min-w-max items-start">
            {STAGES.map((stage, i) => {
              const Icon = stage.icon;
              const active = stageIdx >= i + 1; // +1 because pending is before searching
              const lineActive = stageIdx > i + 1;
              return (
                <div key={stage.key} className="flex flex-1 flex-col items-center">
                  <div className="flex w-full items-center">
                    {i > 0 && (
                      <div className={`h-0.5 flex-1 transition-colors ${lineActive ? "bg-brand" : "bg-border"}`} />
                    )}
                    <div
                      className={`grid size-9 place-items-center rounded-full border-2 transition-colors ${
                        active
                          ? "border-brand bg-brand text-white"
                          : "border-border bg-background text-muted-foreground"
                      }`}
                    >
                      <Icon className="size-4" />
                    </div>
                    {i < STAGES.length - 1 && (
                      <div className={`h-0.5 flex-1 transition-colors ${lineActive ? "bg-brand" : "bg-border"}`} />
                    )}
                  </div>
                  <p className={`mt-2 w-16 text-center text-[9px] font-semibold sm:text-[10px] ${active ? "text-foreground" : "text-muted-foreground"}`}>
                    {stage.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Details */}
      <div className="mt-6 grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
        {[
          { icon: MapPin,    label: "Pickup",  value: booking.pickup_address },
          { icon: MapPin,    label: "Drop",    value: booking.drop_address },
          { icon: Wallet,    label: "Fare",    value: `₹${booking.final_fare ?? booking.estimated_fare}` },
          { icon: Calendar,  label: "Booked",  value: new Date(booking.created_at).toLocaleString("en-IN") },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-start gap-3">
            <div className="grid size-8 shrink-0 place-items-center rounded-full bg-brand/10">
              <Icon className="size-3.5 text-brand" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className="text-sm font-bold">{value}</p>
            </div>
          </div>
        ))}
      </div>

      {booking.driver?.name && (
        <div className="mt-4 flex items-center gap-3 rounded-xl bg-muted/50 px-4 py-3">
          <div className="grid size-8 shrink-0 place-items-center rounded-full bg-brand/10">
            <User className="size-3.5 text-brand" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Driver</p>
            <p className="text-sm font-bold">{booking.driver.name}</p>
          </div>
        </div>
      )}

      {isActive && (
        <button
          onClick={handleCancel}
          disabled={cancelling}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-100 disabled:opacity-50"
        >
          {cancelling ? <Loader2 className="size-4 animate-spin" /> : <X className="size-4" />}
          Cancel Booking
        </button>
      )}
    </SpotlightCard>
  );
}

function TrackPage() {
  const { user, openAuth } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [searchResult, setSearchResult] = useState<Booking | null | "not_found">(null);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    Promise.allSettled([
      api.get<{ data: Booking }>("/booking/customer/active"),
      api.get<{ data: Booking[] }>("/booking/customer/history"),
    ]).then(([activeRes, historyRes]) => {
      const results: Booking[] = [];
      if (activeRes.status === "fulfilled" && activeRes.value?.data) {
        results.push(activeRes.value.data);
      }
      if (historyRes.status === "fulfilled" && historyRes.value?.data) {
        const history = historyRes.value.data.filter(
          (b) => !results.some((r) => r.id === b.id)
        );
        results.push(...history);
      }
      setBookings(results);
    }).finally(() => setLoading(false));
  }, [user]);

  const handleSearch = async () => {
    const id = query.trim();
    if (!id) return;
    if (!user) { openAuth("/track"); return; }
    setSearching(true);
    setSearchResult(null);
    try {
      const res = await api.get<{ data: Booking }>(`/booking/${id}`);
      setSearchResult(res.data ?? null);
    } catch {
      setSearchResult("not_found");
    } finally {
      setSearching(false);
    }
  };

  const handleCancel = (id: string) => {
    setBookings((prev) =>
      prev.map((b) => b.id === id ? { ...b, status: "cancelled" as BookingStatus } : b)
    );
    if (searchResult && searchResult !== "not_found" && searchResult.id === id) {
      setSearchResult({ ...searchResult, status: "cancelled" });
    }
  };

  const visible = query.trim() ? [] : bookings;

  return (
    <div className="min-h-screen">
      <SiteHeader overlay />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden rounded-b-3xl bg-ink text-ink-foreground">
          <img
            src="/assets/track_order.png"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 size-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/75 to-ink/50" />
          <div className="container-page relative grid items-center gap-8 pb-24 pt-44">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Live tracking</p>
              <h1 className="mt-3 text-4xl font-extrabold md:text-5xl">Track your order</h1>
              <p className="mt-3 max-w-md text-lg opacity-70">
                Enter your Booking ID to see live delivery status.
              </p>
              <div className="mt-7 flex max-w-lg items-center gap-3 rounded-xl border border-ink-foreground/20 bg-ink-foreground/10 px-4 py-3.5 transition-colors focus-within:border-brand/60">
                <Search className="size-4 shrink-0 text-ink-foreground/50" />
                <input
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setSearchResult(null); }}
                  onKeyDown={(e) => { if (e.key === "Enter") handleSearch(); }}
                  placeholder="Enter Booking ID (e.g. BKF123456)"
                  className="w-full bg-transparent text-sm text-ink-foreground outline-none placeholder:text-ink-foreground/40"
                />
                {query && (
                  <button
                    onClick={handleSearch}
                    disabled={searching}
                    className="shrink-0 rounded-lg bg-brand px-3 py-1.5 text-xs font-bold text-white disabled:opacity-60"
                  >
                    {searching ? <Loader2 className="size-3.5 animate-spin" /> : "Search"}
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Results */}
        <div className="container-page py-10">

          {/* Search result */}
          {query.trim() && (
            <div className="mb-8 space-y-5">
              {searching && (
                <div className="flex items-center justify-center gap-2 py-10 text-muted-foreground">
                  <Loader2 className="size-5 animate-spin" /> Looking up booking…
                </div>
              )}
              {searchResult === "not_found" && (
                <div className="rounded-2xl border border-dashed border-border p-10 text-center">
                  <RouteIcon className="mx-auto size-10 text-muted-foreground/30" />
                  <p className="mt-4 text-sm font-semibold text-muted-foreground">Booking not found</p>
                  <p className="mt-1 text-xs text-muted-foreground">Check the ID and try again.</p>
                </div>
              )}
              {searchResult && searchResult !== "not_found" && (
                <BookingCard booking={searchResult} onCancel={handleCancel} />
              )}
            </div>
          )}

          {/* My bookings */}
          {!query.trim() && (
            <>
              {!user ? (
                <div className="rounded-2xl border border-dashed border-border p-14 text-center">
                  <RouteIcon className="mx-auto size-10 text-muted-foreground/30" />
                  <p className="mt-4 text-sm font-semibold text-muted-foreground">Sign in to view your orders</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Log in with your mobile number to see all your past and active deliveries.
                  </p>
                  <button
                    onClick={() => openAuth("/track")}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90"
                  >
                    Sign In <ArrowRight className="size-4" />
                  </button>
                </div>
              ) : loading ? (
                <div className="flex items-center justify-center gap-2 py-16 text-muted-foreground">
                  <Loader2 className="size-5 animate-spin" /> Loading your orders…
                </div>
              ) : visible.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border p-14 text-center">
                  <RouteIcon className="mx-auto size-10 text-muted-foreground/30" />
                  <p className="mt-4 text-sm font-semibold text-muted-foreground">No orders yet</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Book a delivery and your orders will appear here.
                  </p>
                  <a
                    href="/book"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90"
                  >
                    Book a Delivery <ArrowRight className="size-4" />
                  </a>
                </div>
              ) : (
                <div className="space-y-5">
                  {visible.map((b) => (
                    <BookingCard key={b.id} booking={b} onCancel={handleCancel} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
