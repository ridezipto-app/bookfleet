import { createFileRoute, Link, useNavigate, useSearch } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { ArrowRight, ChevronLeft, Loader2, MapPin, Package, ShieldCheck, Truck, Zap } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

export const Route = createFileRoute("/login")({
  validateSearch: (s: Record<string, unknown>) => ({
    redirect: typeof s.redirect === "string" ? s.redirect : "/book",
  }),
  component: LoginPage,
});

type Step = "phone" | "otp" | "success";

function LoginPage() {
  const navigate = useNavigate();
  const { redirect } = useSearch({ from: "/login" });
  const { user, setUser } = useAuth();

  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resendTimer, setResendTimer] = useState(0);

  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Already logged in → go straight through
  useEffect(() => {
    if (user) navigate({ to: redirect as "/" });
  }, [user, navigate, redirect]);

  useEffect(() => {
    if (resendTimer <= 0) return;
    const id = setTimeout(() => setResendTimer((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [resendTimer]);

  const handleSendOtp = async () => {
    if (phone.length !== 10) { setError("Enter a valid 10-digit mobile number."); return; }
    setError(""); setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setStep("otp");
    setResendTimer(30);
    setTimeout(() => otpRefs.current[0]?.focus(), 80);
  };

  const handleOtpChange = (i: number, val: string) => {
    if (!/^\d*$/.test(val)) return;
    const next = [...otp]; next[i] = val.slice(-1); setOtp(next); setError("");
    if (val && i < 5) otpRefs.current[i + 1]?.focus();
  };

  const handleOtpKey = (i: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[i] && i > 0) otpRefs.current[i - 1]?.focus();
    if (e.key === "Enter") handleVerify();
  };

  const handleVerify = async () => {
    const code = otp.join("");
    if (code.length !== 6) { setError("Enter the 6-digit OTP."); return; }
    setError(""); setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setUser({ phone: `+91${phone}` });
    setStep("success");
    setTimeout(() => navigate({ to: redirect as "/" }), 1000);
  };

  const handleResend = async () => {
    if (resendTimer > 0) return;
    setOtp(["", "", "", "", "", ""]); setError(""); setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false); setResendTimer(30);
    setTimeout(() => otpRefs.current[0]?.focus(), 80);
  };

  return (
    <div className="flex min-h-screen bg-[#f5f5f3]">

      {/* ── Left — Form panel ── */}
      <div className="flex flex-1 flex-col justify-center px-6 py-12 lg:px-16 xl:px-24">
        {/* Back to home */}
        <Link to="/" className="mb-10 inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors">
          <ChevronLeft className="size-4" /> Back to Bookfleet
        </Link>

        <div className="mx-auto w-full max-w-sm">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-muted-foreground shadow-sm">
            <MapPin className="size-3.5 text-brand" />
            Fast delivery · Book in 2 minutes · Pan India
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
            {step === "otp" ? "Verification" : step === "success" ? "All done" : "Welcome back"}
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-foreground">
            {step === "success" ? "You're in!" : step === "otp" ? "Enter OTP" : "Sign in"}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {step === "success"
              ? "Redirecting you to booking…"
              : step === "otp"
              ? `A 6-digit code was sent to +91 ${phone}. Keep this tab open.`
              : "No password needed. Just your mobile number and a one-time code."}
          </p>

          <div className="mt-8 space-y-4">

            {/* ── Phone step ── */}
            {step === "phone" && (
              <>
                <div>
                  <label className="text-xs font-bold text-foreground">Mobile number <span className="text-red-500">*</span></label>
                  <div className="mt-1.5 flex overflow-hidden rounded-2xl border border-border bg-white shadow-sm focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/15 transition-all">
                    <span className="flex items-center border-r border-border bg-muted/50 px-4 text-sm font-bold text-foreground">
                      +91
                    </span>
                    <input
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={phone}
                      autoFocus
                      onChange={(e) => { setPhone(e.target.value.replace(/\D/g, "")); setError(""); }}
                      onKeyDown={(e) => { if (e.key === "Enter") handleSendOtp(); }}
                      placeholder="Enter your mobile number"
                      className="flex-1 bg-transparent px-4 py-3.5 text-sm font-semibold outline-none placeholder:font-normal placeholder:text-muted-foreground/60"
                    />
                  </div>
                  {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
                  <p className="mt-1.5 text-xs text-muted-foreground">We'll send a 6-digit code to this number.</p>
                </div>

                <button
                  onClick={handleSendOtp}
                  disabled={loading}
                  className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-foreground py-3.5 text-sm font-bold text-background transition-all hover:opacity-85 disabled:opacity-50"
                >
                  {loading
                    ? <Loader2 className="size-4 animate-spin" />
                    : <><ArrowRight className="size-4" /> Send OTP</>}
                </button>
              </>
            )}

            {/* ── OTP step ── */}
            {step === "otp" && (
              <>
                <div>
                  <label className="text-xs font-bold text-foreground">6-digit OTP <span className="text-red-500">*</span></label>
                  <div className="mt-2 flex gap-2">
                    {otp.map((digit, i) => (
                      <input
                        key={i}
                        ref={(el) => { otpRefs.current[i] = el; }}
                        type="tel"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(i, e.target.value)}
                        onKeyDown={(e) => handleOtpKey(i, e)}
                        className="flex-1 aspect-square rounded-2xl border border-border bg-white text-center text-xl font-extrabold shadow-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/15 transition-all"
                      />
                    ))}
                  </div>
                  {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
                </div>

                <button
                  onClick={handleVerify}
                  disabled={loading}
                  className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-foreground py-3.5 text-sm font-bold text-background transition-all hover:opacity-85 disabled:opacity-50"
                >
                  {loading
                    ? <Loader2 className="size-4 animate-spin" />
                    : <><ShieldCheck className="size-4" /> Verify & Continue</>}
                </button>

                <div className="flex items-center justify-between text-xs">
                  <button onClick={() => { setStep("phone"); setOtp(["","","","","",""]); setError(""); }} className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors">
                    <ChevronLeft className="size-3.5" /> Change number
                  </button>
                  <button onClick={handleResend} disabled={resendTimer > 0} className="font-semibold text-brand disabled:text-muted-foreground disabled:cursor-not-allowed">
                    {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend OTP"}
                  </button>
                </div>
              </>
            )}

            {/* ── Success ── */}
            {step === "success" && (
              <div className="flex flex-col items-center gap-3 py-6 text-center">
                <div className="grid size-16 place-items-center rounded-full bg-green-100">
                  <ShieldCheck className="size-8 text-green-600" />
                </div>
                <p className="font-bold">Verified! Taking you to booking…</p>
              </div>
            )}

          </div>

          {step !== "success" && (
            <p className="mt-6 text-xs text-muted-foreground">
              By continuing, you accept our{" "}
              <Link to="/terms-and-conditions" className="font-semibold text-foreground hover:underline">Terms and Conditions</Link>
              {" "}and{" "}
              <Link to="/privacy-policy" className="font-semibold text-foreground hover:underline">Privacy Policy</Link>.
            </p>
          )}
        </div>
      </div>

      {/* ── Right — Brand panel (hidden on mobile) ── */}
      <div className="hidden lg:flex lg:w-[48%] xl:w-[52%] flex-col justify-between bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 p-14 text-white">
        {/* Top */}
        <div>
          {/* Logo */}
          <BookfleetLogoWhite className="h-9 w-auto" />

          {/* Badge */}
          <div className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold backdrop-blur-sm">
            Book in 2 min · Pan India
          </div>

          {/* Headline */}
          <h2 className="mt-6 text-5xl font-extrabold leading-tight tracking-tight">
            Move anything.<br />
            <span className="italic text-blue-200">Anytime.</span>
          </h2>

          {/* Features */}
          <ul className="mt-10 space-y-4">
            {[
              { icon: Zap,          text: "Book a delivery in under 2 minutes" },
              { icon: MapPin,       text: "Live tracking from pickup to doorstep" },
              { icon: Truck,        text: "Bike, scooty, auto, pickup or mini truck" },
              { icon: Package,      text: "Transparent pricing — no hidden charges" },
              { icon: ShieldCheck,  text: "Verified delivery partners only" },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm font-medium">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/15">
                  <Icon className="size-4" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom */}
        <p className="text-xs text-white/40">© {new Date().getFullYear()} Bookfleet Technologies Pvt. Ltd.</p>
      </div>

    </div>
  );
}

function BookfleetLogoWhite({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 72" className={className} aria-label="Bookfleet">
      <path d="M18 14 L34 36 L18 58" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M32 14 L48 36 L32 58" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M46 14 L62 36 L46 58" fill="none" stroke="#ffffff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <text x="76" y="52" fontFamily="Geist, ui-sans-serif, system-ui, sans-serif" fontWeight="800" fontSize="44" fill="#ffffff" fontStyle="italic">book</text>
      <text x="182" y="52" fontFamily="Geist, ui-sans-serif, system-ui, sans-serif" fontWeight="800" fontSize="44" fill="rgba(191,219,254,1)" fontStyle="italic">fleet</text>
    </svg>
  );
}
