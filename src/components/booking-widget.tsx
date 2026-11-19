import { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import {
  VEHICLES,
  estimateDistanceKm,
  fareFor,
  newBookingId,
  saveBooking,
  type Booking,
} from "@/lib/porter-data";

type Category = "twowheeler" | "goods";

const CATEGORIES: Array<{ id: Category; label: string; sub: string; image: string }> = [
  {
    id: "twowheeler",
    label: "Two Wheeler",
    sub: "Bike & Scooty",
    image: "/assets/bike.png",
  },
  {
    id: "goods",
    label: "Goods Vehicle",
    sub: "Auto · Pickup · Mini Truck",
    image: "/assets/auto.png",
  },
];

const VEHICLE_IMAGES: Record<string, string> = {
  bike: "/assets/bike.png",
  scooty: "/assets/scooty.png",
  auto: "/assets/auto.png",
  pickup: "/assets/pickup.png",
  minitruck: "/assets/truck.png",
};

const TWOWHEELER_VEHICLES = VEHICLES.filter((v) => v.id === "bike" || v.id === "scooty");
const GOODS_VEHICLES = VEHICLES.filter((v) => v.id === "auto" || v.id === "pickup" || v.id === "minitruck");

export function BookingWidget() {
  const [category, setCategory] = useState<Category>("twowheeler");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [vehicleId, setVehicleId] = useState(VEHICLES[0]!.id);
  const [placed, setPlaced] = useState<Booking | null>(null);

  const categoryVehicles = category === "twowheeler" ? TWOWHEELER_VEHICLES : GOODS_VEHICLES;
  const vehicle = VEHICLES.find((v) => v.id === vehicleId) ?? VEHICLES[0]!;
  const ready = pickup.trim().length > 2 && drop.trim().length > 2;
  const distanceKm = useMemo(
    () => (ready ? estimateDistanceKm(pickup, drop) : 0),
    [ready, pickup, drop],
  );

  function handleCategoryChange(cat: Category) {
    setCategory(cat);
    if (cat === "twowheeler") setVehicleId("bike");
    else setVehicleId("auto");
  }

  function book() {
    const booking: Booking = {
      id: newBookingId(),
      pickup,
      drop,
      vehicleId: vehicle.id,
      vehicleName: vehicle.name,
      distanceKm,
      fare: fareFor(vehicle, distanceKm),
      createdAt: new Date().toISOString(),
      status: "Searching for Rider",
    };
    saveBooking(booking);
    setPlaced(booking);
    toast.success(`Booking ${booking.id} confirmed`, {
      description: `${vehicle.name} assigned. Track your delivery live.`,
    });
  }

  if (placed) {
    return (
      <div className="rounded-2xl bg-card p-6 shadow-[0_8px_48px_-12px_rgba(0,0,0,0.22)]">
        <CheckCircle2 className="size-10 text-brand" />
        <h2 className="mt-3 text-2xl font-extrabold">Booking Confirmed!</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Order <span className="font-semibold text-foreground">{placed.id}</span> · Searching for a delivery partner.
        </p>
        <dl className="mt-5 space-y-3 text-sm">
          {(
            [
              ["Vehicle", placed.vehicleName],
              ["Pickup", placed.pickup],
              ["Drop", placed.drop],
              ["Distance", `${placed.distanceKm} km`],
              ["Estimated Fare", `₹${placed.fare}`],
            ] as const
          ).map(([label, value]) => (
            <div key={label} className="flex justify-between border-b border-border pb-2">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <Link
          to="/track"
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3.5 text-sm font-bold text-white transition-opacity hover:opacity-90"
        >
          Track Delivery <ArrowRight className="size-4" />
        </Link>
        <button
          onClick={() => {
            setPlaced(null);
            setPickup("");
            setDrop("");
          }}
          className="mt-3 w-full rounded-xl border border-border px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-80"
        >
          Book another delivery
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-card p-6 shadow-[0_8px_48px_-12px_rgba(0,0,0,0.22)]">
      <p className="mb-4 text-center text-sm font-bold text-foreground">Book a Delivery</p>

      {/* Category tabs */}
      <div className="grid grid-cols-2 gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => handleCategoryChange(cat.id)}
            className={`flex flex-col items-center gap-2 rounded-xl border px-2 pb-3 pt-4 text-center transition-all duration-200 ${
              category === cat.id
                ? "border-brand bg-brand/5 shadow-sm"
                : "border-border hover:border-brand/30 hover:bg-muted/40"
            }`}
          >
            <div className="flex h-12 items-center justify-center">
              <img
                src={cat.image}
                alt={cat.label}
                className="h-10 w-auto object-contain drop-shadow-sm"
              />
            </div>
            <p className="text-xs font-bold leading-tight">{cat.label}</p>
            <p className="text-[10px] leading-tight text-muted-foreground">{cat.sub}</p>
          </button>
        ))}
      </div>

      {/* Addresses */}
      <div className="mt-4 overflow-hidden rounded-xl border border-input transition-colors focus-within:border-ring">
        <div className="flex items-center gap-3 px-4 py-3">
          <span className="size-2.5 shrink-0 rounded-full bg-brand" />
          <input
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            placeholder="Pickup address"
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <div className="border-t border-input" />
        <div className="flex items-center gap-3 px-4 py-3">
          <MapPin className="size-4 shrink-0 text-muted-foreground" />
          <input
            value={drop}
            onChange={(e) => setDrop(e.target.value)}
            placeholder="Drop address"
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
      </div>

      {/* Vehicle chips */}
      <div className="mt-3 flex gap-2 overflow-x-auto pb-0.5">
        {categoryVehicles.map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => setVehicleId(v.id)}
            className={`shrink-0 flex items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-colors ${
              vehicleId === v.id
                ? "border-brand bg-brand/5 text-brand"
                : "border-border hover:border-brand/30"
            }`}
          >
            <img
              src={VEHICLE_IMAGES[v.id] ?? "/assets/bike.png"}
              alt={v.name}
              className="h-9 w-12 object-contain"
            />
            <div>
              <p className={`text-xs font-bold ${vehicleId === v.id ? "text-brand" : "text-foreground"}`}>
                {v.name}
              </p>
              <p className="text-[10px] text-muted-foreground">{v.capacity}</p>
              <p className="text-[10px] text-muted-foreground">{v.size}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Fare estimate */}
      {ready && (
        <div className="mt-4 rounded-xl bg-muted/60 px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              {distanceKm} km · {vehicle.name}
            </div>
            <div className="text-xl font-extrabold text-brand">
              ₹{fareFor(vehicle, distanceKm)}
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-border pt-2">
            <span className="text-[10px] text-muted-foreground">Base fare ₹{vehicle.baseFare} · Max {vehicle.capacity} · {vehicle.size}</span>
          </div>
        </div>
      )}
      {!ready && (
        <p className="mt-3 text-[10px] text-muted-foreground">
          Base fares from ₹{VEHICLES.reduce((m, v) => Math.min(m, v.baseFare), Infinity)}. Final fare calculated on distance.
        </p>
      )}

      <button
        disabled={!ready}
        onClick={book}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3.5 text-sm font-bold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {ready ? "Book a Delivery" : "Get Fare Estimate"} <ArrowRight className="size-4" />
      </button>

      {!ready && (
        <p className="mt-2 text-center text-[11px] text-muted-foreground">
          Enter pickup & drop to see fare estimate
        </p>
      )}
    </div>
  );
}
