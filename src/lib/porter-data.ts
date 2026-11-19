export type Vehicle = {
  id: string;
  name: string;
  capacity: string;
  size: string;
  baseFare: number;
  perKm: number;
  minKm: number;
  bestFor: string;
};

export const VEHICLES: Vehicle[] = [
  {
    id: "bike",
    name: "Bike",
    capacity: "20 kg",
    size: "40 × 40 × 40 cm",
    baseFare: 35,
    perKm: 10,
    minKm: 2,
    bestFor: "Documents · Food · Parcels · Medicines",
  },
  {
    id: "scooty",
    name: "Scooty",
    capacity: "15 kg",
    size: "35 × 35 × 35 cm",
    baseFare: 30,
    perKm: 8,
    minKm: 2,
    bestFor: "Small packages · Local deliveries",
  },
  {
    id: "auto",
    name: "Auto",
    capacity: "200 kg",
    size: "4 × 3 × 3 ft",
    baseFare: 80,
    perKm: 12,
    minKm: 2,
    bestFor: "Grocery · Medium goods · Multiple packages",
  },
  {
    id: "pickup",
    name: "Pickup",
    capacity: "750 kg",
    size: "7 × 4.5 × 4.5 ft",
    baseFare: 180,
    perKm: 18,
    minKm: 3,
    bestFor: "Furniture · Appliances · Business goods",
  },
  {
    id: "minitruck",
    name: "Mini Truck",
    capacity: "2000 kg",
    size: "10 × 6 × 6 ft",
    baseFare: 350,
    perKm: 28,
    minKm: 4,
    bestFor: "Heavy goods · Bulk goods · Business deliveries",
  },
];

export const CITIES = [
  "Bhubaneswar",
  "Cuttack",
  "Rourkela",
  "Puri",
  "Sambalpur",
];

export function estimateDistanceKm(pickup: string, drop: string) {
  const seed = `${pickup.trim().toLowerCase()}|${drop.trim().toLowerCase()}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) % 100000;
  return Number((2.5 + (hash % 220) / 10).toFixed(1));
}

export function fareFor(vehicle: Vehicle, distanceKm: number) {
  const billable = Math.max(distanceKm, vehicle.minKm);
  const fare = vehicle.baseFare + billable * vehicle.perKm;
  return Math.round(fare / 5) * 5;
}

export type Booking = {
  id: string;
  pickup: string;
  drop: string;
  vehicleId: string;
  vehicleName: string;
  distanceKm: number;
  fare: number;
  createdAt: string;
  status: "Searching for Rider" | "Rider Assigned" | "Rider Arriving" | "Picked Up" | "On the Way" | "Delivered";
};

const KEY = "bookfleet_bookings";

export function loadBookings(): Booking[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(window.localStorage.getItem(KEY) ?? "[]") as Booking[];
  } catch {
    return [];
  }
}

export function saveBooking(booking: Booking) {
  const all = [booking, ...loadBookings()].slice(0, 25);
  window.localStorage.setItem(KEY, JSON.stringify(all));
}

export function newBookingId() {
  return `BKF${Math.floor(100000 + Math.random() * 899999)}`;
}
