import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, Cell,
} from "recharts";
import {
  Users, Truck, Package, TrendingUp, TrendingDown, Loader2,
  LogOut, ShieldCheck, ArrowUpRight, ArrowDownRight,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  component: AdminDashboard,
});

const ADMIN_TOKEN_KEY = "bf_admin_token";
const BASE = import.meta.env.VITE_API_BASE_URL as string;

async function adminFetch<T>(path: string, token: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json?.message ?? `Error ${res.status}`);
  return (json?.data !== undefined ? json.data : json) as T;
}

interface DashboardStats {
  users: { total: number; customers: number; drivers: number; registered_drivers: number };
  bookings: { total: number; completed: number; ongoing: number };
  revenue: { total: number };
  pending_kyc: number;
  growth: {
    customers: number;
    drivers: number;
    bookings: number;
    revenue: number;
  };
}

interface AnalyticsData {
  bookings_by_day: { date: string; count: string }[];
  revenue_by_day: { date: string; revenue: string }[];
}

function GrowthBadge({ value }: { value: number }) {
  const up = value >= 0;
  return (
    <span className={`inline-flex items-center gap-0.5 text-xs font-semibold ${up ? "text-emerald-600" : "text-red-500"}`}>
      {up ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}
      {Math.abs(value)}%
    </span>
  );
}

function StatCard({
  label, value, sub, growth, icon: Icon, color,
}: {
  label: string;
  value: string | number;
  sub?: string;
  growth?: number;
  icon: React.ElementType;
  color: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-background p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{label}</span>
        <span className={`grid size-9 place-items-center rounded-xl ${color}`}>
          <Icon className="size-4 text-white" />
        </span>
      </div>
      <p className="mt-3 text-3xl font-extrabold text-foreground">{value.toLocaleString()}</p>
      {sub && <p className="mt-0.5 text-xs text-muted-foreground">{sub}</p>}
      {growth !== undefined && (
        <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <GrowthBadge value={growth} /> vs last 30 days
        </div>
      )}
    </div>
  );
}

const fmtDate = (d: string) =>
  new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short" });

export default function AdminDashboard() {
  const [token, setToken] = useState(() => localStorage.getItem(ADMIN_TOKEN_KEY) ?? "");
  const [inputToken, setInputToken] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    Promise.all([
      adminFetch<DashboardStats>("/admin/dashboard/stats", token),
      adminFetch<AnalyticsData>("/admin/analytics", token),
    ])
      .then(([s, a]) => { setStats(s); setAnalytics(a); setLoggedIn(true); })
      .catch(() => { setToken(""); localStorage.removeItem(ADMIN_TOKEN_KEY); })
      .finally(() => setLoading(false));
  }, [token]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputToken.trim()) return;
    setError(""); setLoading(true);
    try {
      const s = await adminFetch<DashboardStats>("/admin/dashboard/stats", inputToken.trim());
      const a = await adminFetch<AnalyticsData>("/admin/analytics", inputToken.trim());
      setStats(s); setAnalytics(a);
      setToken(inputToken.trim());
      localStorage.setItem(ADMIN_TOKEN_KEY, inputToken.trim());
      setLoggedIn(true);
    } catch {
      setError("Invalid token or insufficient permissions.");
    } finally { setLoading(false); }
  };

  const handleLogout = () => {
    setToken(""); setLoggedIn(false); setStats(null); setAnalytics(null);
    localStorage.removeItem(ADMIN_TOKEN_KEY);
  };

  // ── Login screen ──────────────────────────────────────────────────────────
  if (!loggedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-muted/30 px-4">
        <div className="w-full max-w-sm rounded-3xl border border-border bg-background p-8 shadow-xl">
          <div className="mb-6 flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-blue-600">
              <ShieldCheck className="size-5 text-white" />
            </span>
            <div>
              <p className="text-lg font-extrabold">Admin Dashboard</p>
              <p className="text-xs text-muted-foreground">Bookfleet Operations</p>
            </div>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Admin JWT Token
              </label>
              <textarea
                value={inputToken}
                onChange={(e) => setInputToken(e.target.value)}
                placeholder="Paste your admin token here…"
                rows={4}
                className="mt-2 w-full rounded-xl border border-border bg-muted/40 px-4 py-3 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
              {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
            </div>
            <button
              type="submit"
              disabled={loading || !inputToken.trim()}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 py-3 text-sm font-bold text-white disabled:opacity-60"
            >
              {loading ? <Loader2 className="size-4 animate-spin" /> : "Sign in to Dashboard"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (loading || !stats || !analytics) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="size-8 animate-spin text-blue-600" />
      </div>
    );
  }

  const bookingChartData = analytics.bookings_by_day.map((d) => ({
    date: fmtDate(d.date),
    Bookings: Number(d.count),
  }));

  const revenueChartData = analytics.revenue_by_day.map((d) => ({
    date: fmtDate(d.date),
    "Revenue (₹)": Math.round(Number(d.revenue)),
  }));

  // Rider funnel: registered vs onboarded
  const riderFunnelData = [
    { stage: "Registered", count: stats.users.registered_drivers },
    { stage: "Onboarded", count: stats.users.drivers },
    { stage: "Pending KYC", count: stats.pending_kyc },
  ];

  // Customer vs Driver comparison
  const userCompareData = [
    { name: "Customers", value: stats.users.customers, fill: "#3b82f6" },
    { name: "Drivers", value: stats.users.drivers, fill: "#10b981" },
    { name: "Reg. Riders", value: stats.users.registered_drivers, fill: "#f59e0b" },
  ];

  return (
    <div className="min-h-screen bg-muted/20">
      {/* Top bar */}
      <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="grid size-8 place-items-center rounded-xl bg-blue-600">
              <ShieldCheck className="size-4 text-white" />
            </span>
            <span className="text-lg font-extrabold">Bookfleet Admin</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-xl border border-border px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted"
          >
            <LogOut className="size-4" /> Sign out
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-6 py-8">

        {/* ── Stat cards ── */}
        <section>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-muted-foreground">Overview</h2>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <StatCard label="Customers" value={stats.users.customers} growth={stats.growth.customers}
              icon={Users} color="bg-blue-600" sub="Registered customers" />
            <StatCard label="Onboarded Riders" value={stats.users.drivers} growth={stats.growth.drivers}
              icon={Truck} color="bg-emerald-600" sub={`${stats.users.registered_drivers} total registered`} />
            <StatCard label="Total Bookings" value={stats.bookings.total} growth={stats.growth.bookings}
              icon={Package} color="bg-violet-600"
              sub={`${stats.bookings.completed} completed · ${stats.bookings.ongoing} ongoing`} />
            <StatCard label="Revenue" value={`₹${(stats.revenue.total / 100).toLocaleString("en-IN")}`}
              growth={stats.growth.revenue} icon={TrendingUp} color="bg-orange-500" sub="All time earnings" />
          </div>
        </section>

        {/* ── Rider onboarding funnel ── */}
        <section className="rounded-2xl border border-border bg-background p-6 shadow-sm">
          <h2 className="mb-1 text-base font-bold">Rider Onboarding Funnel</h2>
          <p className="mb-5 text-xs text-muted-foreground">Registered → KYC verified → Fully onboarded</p>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={riderFunnelData} barSize={48}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="stage" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip formatter={(v: number) => [v.toLocaleString(), "Riders"]} />
              <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                {riderFunnelData.map((_, i) => (
                  <Cell key={i} fill={["#10b981", "#3b82f6", "#f59e0b"][i]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </section>

        {/* ── Customer vs Rider comparison ── */}
        <section className="rounded-2xl border border-border bg-background p-6 shadow-sm">
          <h2 className="mb-1 text-base font-bold">Customers vs Riders</h2>
          <p className="mb-5 text-xs text-muted-foreground">Platform user breakdown</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={userCompareData} barSize={56}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip formatter={(v: number) => [v.toLocaleString(), "Users"]} />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {userCompareData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </section>

        {/* ── Bookings per day ── */}
        <section className="rounded-2xl border border-border bg-background p-6 shadow-sm">
          <h2 className="mb-1 text-base font-bold">Bookings — Last 30 Days</h2>
          <p className="mb-5 text-xs text-muted-foreground">Daily booking volume</p>
          {bookingChartData.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">No booking data yet</p>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={bookingChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} interval="preserveStartEnd" />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="Bookings" stroke="#3b82f6" strokeWidth={2.5}
                  dot={{ r: 3, fill: "#3b82f6" }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </section>

        {/* ── Revenue per day ── */}
        <section className="rounded-2xl border border-border bg-background p-6 shadow-sm">
          <h2 className="mb-1 text-base font-bold">Revenue — Last 30 Days</h2>
          <p className="mb-5 text-xs text-muted-foreground">Daily revenue from completed payments</p>
          {revenueChartData.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">No revenue data yet</p>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={revenueChartData} barSize={16}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} interval="preserveStartEnd" />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `₹${v}`} />
                <Tooltip formatter={(v: number) => [`₹${v.toLocaleString()}`, "Revenue"]} />
                <Bar dataKey="Revenue (₹)" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </section>

        {/* ── Growth summary ── */}
        <section className="rounded-2xl border border-border bg-background p-6 shadow-sm">
          <h2 className="mb-1 text-base font-bold">30-Day Growth</h2>
          <p className="mb-5 text-xs text-muted-foreground">Current vs previous 30-day period</p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: "Customers", value: stats.growth.customers, icon: Users },
              { label: "Riders", value: stats.growth.drivers, icon: Truck },
              { label: "Bookings", value: stats.growth.bookings, icon: Package },
              { label: "Revenue", value: stats.growth.revenue, icon: TrendingUp },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="rounded-xl border border-border p-4 text-center">
                <Icon className="mx-auto mb-2 size-5 text-muted-foreground" />
                <p className="text-xs text-muted-foreground">{label}</p>
                <div className="mt-1 flex items-center justify-center gap-1">
                  {value >= 0
                    ? <TrendingUp className="size-4 text-emerald-600" />
                    : <TrendingDown className="size-4 text-red-500" />}
                  <span className={`text-xl font-extrabold ${value >= 0 ? "text-emerald-600" : "text-red-500"}`}>
                    {value >= 0 ? "+" : ""}{value}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}
