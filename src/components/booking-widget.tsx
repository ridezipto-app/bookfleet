import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, MapPin, Loader2, Tag, X, LocateFixed } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/api";

// ─── Types ─────────────────────────────────────────────────────────────────

type VehicleType = "bike" | "scooty" | "auto" | "pickup" | "mini_truck";

interface VehicleOption {
  id: VehicleType;
  name: string;
  capacity: string;
  baseFare: number;
  perKm: number;
  image: string;
  category: "twowheeler" | "goods";
  size: string;
}

interface LocationResult {
  address: string;
  latitude: number;
  longitude: number;
}

interface BookingResult {
  id: string;
  status: string;
  estimated_fare: number;
  vehicle_type: string;
  pickup_address: string;
  drop_address: string;
}

// ─── Static vehicle data (prices from backend pricing, displayed locally) ──

const VEHICLES: VehicleOption[] = [
  { id: "bike",      name: "Bike",       capacity: "20 kg",    baseFare: 35,  perKm: 10, image: "/assets/bike.png",   category: "twowheeler", size: "40×40×40 cm" },
  { id: "scooty",    name: "Scooty",     capacity: "15 kg",    baseFare: 30,  perKm: 8,  image: "/assets/scooty.png", category: "twowheeler", size: "35×35×35 cm" },
  { id: "auto",      name: "Auto",       capacity: "200 kg",   baseFare: 80,  perKm: 12, image: "/assets/auto.png",   category: "goods",      size: "4×3×3 ft" },
  { id: "pickup",    name: "Pickup",     capacity: "750 kg",   baseFare: 180, perKm: 18, image: "/assets/pickup.png", category: "goods",      size: "7×4.5×4.5 ft" },
  { id: "mini_truck",name: "Mini Truck", capacity: "2000 kg",  baseFare: 350, perKm: 28, image: "/assets/truck.png",  category: "goods",      size: "10×6×6 ft" },
];

const TWO_WHEELER = VEHICLES.filter((v) => v.category === "twowheeler");
const GOODS       = VEHICLES.filter((v) => v.category === "goods");

// ─── Google Maps script loader ──────────────────────────────────────────────

function loadGoogleMaps(): Promise<void> {
  return new Promise((resolve) => {
    if ((window as any).google?.maps?.places) { resolve(); return; }
    const existing = document.getElementById("gm-script");
    if (existing) { existing.addEventListener("load", () => resolve()); return; }
    const s = document.createElement("script");
    s.id  = "gm-script";
    s.src = `https://maps.googleapis.com/maps/api/js?key=${import.meta.env.VITE_GOOGLE_MAPS_KEY}&libraries=places`;
    s.async = true;
    s.onload = () => resolve();
    document.head.appendChild(s);
  });
}

// ─── Address autocomplete input ─────────────────────────────────────────────

function AddressInput({
  placeholder,
  value,
  onChange,
  onSelect,
  icon,
  onDetect,
  detecting,
}: {
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  onSelect: (loc: LocationResult) => void;
  icon: React.ReactNode;
  onDetect?: () => void;
  detecting?: boolean;
}) {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let ac: any;
    loadGoogleMaps().then(() => {
      if (!ref.current) return;
      ac = new (window as any).google.maps.places.Autocomplete(ref.current, {
        componentRestrictions: { country: "in" },
        fields: ["formatted_address", "geometry"],
      });
      ac.addListener("place_changed", () => {
        const place = ac.getPlace();
        if (!place.geometry) return;
        onSelect({
          address: place.formatted_address,
          latitude:  place.geometry.location.lat(),
          longitude: place.geometry.location.lng(),
        });
      });
    });
    return () => {
      if (ac && (window as any).google?.maps?.event)
        (window as any).google.maps.event.clearInstanceListeners(ac);
    };
  }, []);

  return (
    <div className="flex items-center gap-3 px-4 py-3">
      {icon}
      <input
        ref={ref}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        autoComplete="off"
      />
      {onDetect && (
        <button
          type="button"
          onClick={onDetect}
          disabled={detecting}
          title="Use my current location"
          className="shrink-0 rounded-lg p-1 text-muted-foreground transition-colors hover:text-brand disabled:opacity-50"
        >
          {detecting
            ? <Loader2 className="size-4 animate-spin" />
            : <LocateFixed className="size-4" />}
        </button>
      )}
    </div>
  );
}

// ─── Main widget ─────────────────────────────────────────────────────────────

export function BookingWidget() {
  const { user, openAuth } = useAuth();

  const [category, setCategory]   = useState<"twowheeler" | "goods">("twowheeler");
  const [vehicleId, setVehicleId] = useState<VehicleType>("bike");

  const [pickupText, setPickupText] = useState("");
  const [dropText,   setDropText]   = useState("");
  const [pickup,     setPickup]     = useState<LocationResult | null>(null);
  const [drop,       setDrop]       = useState<LocationResult | null>(null);

  const [senderName,  setSenderName]  = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [receiverName,  setReceiverName]  = useState("");
  const [receiverPhone, setReceiverPhone] = useState("");
  const [goodsDesc, setGoodsDesc] = useState("");

  const [fareEstimate, setFareEstimate] = useState<number | null>(null);
  const [estimating,   setEstimating]   = useState(false);
  const [detecting,    setDetecting]    = useState(false);

  const handleDetectLocation = () => {
    if (!navigator.geolocation) return;
    setDetecting(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        loadGoogleMaps().then(() => {
          const geocoder = new (window as any).google.maps.Geocoder();
          geocoder.geocode({ location: { lat: latitude, lng: longitude } }, (results: any[], status: string) => {
            setDetecting(false);
            if (status === "OK" && results[0]) {
              const address = results[0].formatted_address;
              setPickup({ address, latitude, longitude });
              setPickupText(address);
            }
          });
        });
      },
      () => setDetecting(false),
      { timeout: 8000 }
    );
  };

  const [couponCode,    setCouponCode]    = useState("");
  const [couponInput,   setCouponInput]   = useState("");
  const [couponDiscount, setCouponDiscount] = useState<number | null>(null);
  const [couponError,   setCouponError]   = useState("");
  const [couponLoading, setCouponLoading] = useState(false);

  const [booking,  setBooking]  = useState<BookingResult | null>(null);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");

  const vehicle = VEHICLES.find((v) => v.id === vehicleId) ?? VEHICLES[0]!;
  const ready   = !!pickup && !!drop;

  function handleCategoryChange(cat: "twowheeler" | "goods") {
    setCategory(cat);
    setVehicleId(cat === "twowheeler" ? "bike" : "auto");
    setFareEstimate(null);
    setCouponCode(""); setCouponInput(""); setCouponDiscount(null); setCouponError("");
  }

  const applyCoupon = async () => {
    if (!couponInput.trim()) return;
    setCouponLoading(true); setCouponError("");
    try {
      const res = await api.post<{ discount_amount?: number; discount?: number }>("/booking/coupon/validate", { coupon_code: couponInput.trim().toUpperCase() });
      const discount = res.discount_amount ?? res.discount ?? 0;
      setCouponCode(couponInput.trim().toUpperCase());
      setCouponDiscount(discount);
    } catch (e: any) {
      setCouponError(e?.message ?? "Invalid coupon code");
    } finally {
      setCouponLoading(false);
    }
  };

  const removeCoupon = () => {
    setCouponCode(""); setCouponInput(""); setCouponDiscount(null); setCouponError("");
  };

  // Auto-fetch fare estimate when both locations + vehicle are set
  useEffect(() => {
    if (!pickup || !drop) { setFareEstimate(null); return; }
    let cancelled = false;
    setEstimating(true);
    api.post<{ estimated_fare: number }>("/booking/estimate-fare", {
      pickup_location: { latitude: pickup.latitude, longitude: pickup.longitude, address: pickup.address },
      drop_location:   { latitude: drop.latitude,   longitude: drop.longitude,   address: drop.address },
      vehicle_type: vehicleId,
    })
      .then((r) => { if (!cancelled) setFareEstimate(r.estimated_fare); })
      .catch(() => {
        if (!cancelled) {
          // Fallback: local estimate
          const dist = Math.abs(pickup.latitude - drop.latitude) * 111 + Math.abs(pickup.longitude - drop.longitude) * 111;
          const km = Math.max(dist, vehicle.perKm);
          setFareEstimate(Math.round((vehicle.baseFare + km * vehicle.perKm) / 5) * 5);
        }
      })
      .finally(() => { if (!cancelled) setEstimating(false); });
    return () => { cancelled = true; };
  }, [pickup, drop, vehicleId]);

  async function handleBook() {
    if (!user) { openAuth(); return; }
    if (!pickup || !drop) return;
    if (!senderName || !senderPhone || !receiverName || !receiverPhone) {
      setError("Please fill in sender and receiver details.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await api.post<BookingResult>("/booking/create", {
        sender_name:    senderName,
        sender_phone:   `+91${senderPhone.replace(/\D/g, "").slice(-10)}`,
        receiver_name:  receiverName,
        receiver_phone: `+91${receiverPhone.replace(/\D/g, "").slice(-10)}`,
        pickup_location: { latitude: pickup.latitude, longitude: pickup.longitude, address: pickup.address },
        drop_location:   { latitude: drop.latitude,   longitude: drop.longitude,   address: drop.address },
        vehicle_type:    vehicleId,
        service_category: category === "twowheeler" ? "send_packages" : "transport_goods",
        goods_description: goodsDesc || "General goods",
        payment_by: "sender",
        ...(couponCode ? { coupon_code: couponCode } : {}),
      });
      setBooking(res);
      toast.success("Booking confirmed!", { description: `Searching for a delivery partner near you.` });
    } catch (e: any) {
      setError(e?.message ?? "Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // ── Confirmed state ──────────────────────────────────────────────────────
  if (booking) {
    return (
      <div className="rounded-2xl bg-card p-6 shadow-[0_8px_48px_-12px_rgba(0,0,0,0.22)]">
        <CheckCircle2 className="size-10 text-brand" />
        <h2 className="mt-3 text-2xl font-extrabold">Booking Confirmed!</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Order <span className="font-semibold text-foreground">{booking.id}</span> · Searching for a delivery partner.
        </p>
        <dl className="mt-5 space-y-3 text-sm">
          {([
            ["Vehicle",        vehicle.name],
            ["Pickup",         pickup?.address ?? ""],
            ["Drop",           drop?.address ?? ""],
            ["Estimated Fare", `₹${fareEstimate ?? booking.estimated_fare ?? "—"}`],
          ] as const).map(([label, value]) => (
            <div key={label} className="flex justify-between border-b border-border pb-2">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-semibold text-right max-w-[55%]">{value}</dd>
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
            setBooking(null); setPickup(null); setDrop(null);
            setPickupText(""); setDropText("");
            setSenderName(""); setSenderPhone("");
            setReceiverName(""); setReceiverPhone("");
            setGoodsDesc(""); setFareEstimate(null);
          }}
          className="mt-3 w-full rounded-xl border border-border px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-80"
        >
          Book another delivery
        </button>
      </div>
    );
  }

  // ── Booking form ─────────────────────────────────────────────────────────
  return (
    <div className="rounded-2xl bg-card p-6 shadow-[0_8px_48px_-12px_rgba(0,0,0,0.22)] space-y-4">
      <p className="text-center text-sm font-bold text-foreground">Book a Delivery</p>

      {/* Category tabs */}
      <div className="grid grid-cols-2 gap-2">
        {([
          { id: "twowheeler" as const, label: "Two Wheeler", sub: "Bike & Scooty",          image: "/assets/bike.png" },
          { id: "goods"      as const, label: "Goods Vehicle", sub: "Auto · Pickup · Truck", image: "/assets/auto.png" },
        ]).map((cat) => (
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
            <img src={cat.image} alt={cat.label} className="h-10 w-auto object-contain drop-shadow-sm" />
            <p className="text-xs font-bold leading-tight">{cat.label}</p>
            <p className="text-[10px] leading-tight text-muted-foreground">{cat.sub}</p>
          </button>
        ))}
      </div>

      {/* Address inputs */}
      <div className="overflow-hidden rounded-xl border border-input transition-colors focus-within:border-ring">
        <AddressInput
          placeholder="Pickup address"
          value={pickupText}
          onChange={(v) => { setPickupText(v); if (!v) setPickup(null); }}
          onSelect={(loc) => { setPickup(loc); setPickupText(loc.address); }}
          icon={<span className="size-2.5 shrink-0 rounded-full bg-brand" />}
          onDetect={handleDetectLocation}
          detecting={detecting}
        />
        <div className="border-t border-input" />
        <AddressInput
          placeholder="Drop address"
          value={dropText}
          onChange={(v) => { setDropText(v); if (!v) setDrop(null); }}
          onSelect={(loc) => { setDrop(loc); setDropText(loc.address); }}
          icon={<MapPin className="size-4 shrink-0 text-muted-foreground" />}
        />
      </div>

      {/* Vehicle chips */}
      <div className="flex gap-2 overflow-x-auto pb-0.5">
        {(category === "twowheeler" ? TWO_WHEELER : GOODS).map((v) => (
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
            <img src={v.image} alt={v.name} className="h-9 w-12 object-contain" />
            <div>
              <p className={`text-xs font-bold ${vehicleId === v.id ? "text-brand" : "text-foreground"}`}>{v.name}</p>
              <p className="text-[10px] text-muted-foreground">{v.capacity}</p>
              <p className="text-[10px] text-muted-foreground">{v.size}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Fare estimate */}
      {ready && (
        <div className="rounded-xl bg-muted/60 px-4 py-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{vehicle.name}</span>
            <span className="text-xl font-extrabold text-brand flex items-center gap-1">
              {estimating ? (
                <Loader2 className="size-4 animate-spin" />
              ) : fareEstimate != null ? (
                <span>
                  {couponDiscount ? (
                    <>
                      <span className="text-sm line-through text-muted-foreground mr-1">₹{fareEstimate}</span>
                      ₹{Math.max(0, fareEstimate - couponDiscount)}
                    </>
                  ) : `₹${fareEstimate}`}
                </span>
              ) : "—"}
            </span>
          </div>
          <p className="mt-1 text-[10px] text-muted-foreground">
            Base ₹{vehicle.baseFare} · Max {vehicle.capacity}
            {couponDiscount ? ` · Coupon saves ₹${couponDiscount}` : ""}
          </p>
        </div>
      )}

      {/* Coupon code */}
      {ready && (
        <div>
          {couponCode ? (
            <div className="flex items-center justify-between rounded-xl border border-green-200 bg-green-50 px-4 py-2.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-green-700">
                <Tag className="size-3.5" />
                {couponCode} applied · saves ₹{couponDiscount}
              </div>
              <button onClick={removeCoupon} className="text-green-600 hover:text-green-800">
                <X className="size-4" />
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <div className="flex flex-1 items-center gap-2 rounded-xl border border-input bg-muted/40 px-3 py-2.5 focus-within:border-brand">
                <Tag className="size-3.5 shrink-0 text-muted-foreground" />
                <input
                  value={couponInput}
                  onChange={(e) => { setCouponInput(e.target.value.toUpperCase()); setCouponError(""); }}
                  onKeyDown={(e) => { if (e.key === "Enter") applyCoupon(); }}
                  placeholder="Coupon code"
                  className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
              </div>
              <button
                onClick={applyCoupon}
                disabled={couponLoading || !couponInput.trim()}
                className="rounded-xl border border-brand px-4 py-2.5 text-sm font-bold text-brand transition-colors hover:bg-brand/5 disabled:opacity-40"
              >
                {couponLoading ? <Loader2 className="size-4 animate-spin" /> : "Apply"}
              </button>
            </div>
          )}
          {couponError && <p className="mt-1 text-xs text-red-500">{couponError}</p>}
        </div>
      )}

      {/* Sender / receiver details (shown once addresses are set) */}
      {ready && (
        <div className="space-y-3">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Sender</p>
          <div className="grid grid-cols-2 gap-2">
            <input
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="Name"
              className="rounded-xl border border-input bg-muted/40 px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
            <input
              value={senderPhone}
              onChange={(e) => setSenderPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
              placeholder="Phone"
              inputMode="numeric"
              className="rounded-xl border border-input bg-muted/40 px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Receiver</p>
          <div className="grid grid-cols-2 gap-2">
            <input
              value={receiverName}
              onChange={(e) => setReceiverName(e.target.value)}
              placeholder="Name"
              className="rounded-xl border border-input bg-muted/40 px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
            <input
              value={receiverPhone}
              onChange={(e) => setReceiverPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
              placeholder="Phone"
              inputMode="numeric"
              className="rounded-xl border border-input bg-muted/40 px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
          </div>
          <input
            value={goodsDesc}
            onChange={(e) => setGoodsDesc(e.target.value)}
            placeholder="Goods description (e.g. clothes, documents)"
            className="w-full rounded-xl border border-input bg-muted/40 px-3 py-2.5 text-sm outline-none focus:border-brand"
          />
        </div>
      )}

      {error && <p className="text-xs text-red-500">{error}</p>}

      <button
        disabled={loading || (!ready)}
        onClick={handleBook}
        className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3.5 text-sm font-bold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {loading ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <>{ready ? (user ? "Book Delivery" : "Sign in to Book") : "Get Fare Estimate"} <ArrowRight className="size-4" /></>
        )}
      </button>

      {!ready && (
        <p className="text-center text-[11px] text-muted-foreground">
          Enter pickup & drop to see fare estimate
        </p>
      )}
    </div>
  );
}
