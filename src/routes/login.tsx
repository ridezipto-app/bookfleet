import { createFileRoute, Link, useNavigate, useSearch } from "@tanstack/react-router";
import { useState, useRef, useEffect } from "react";
import { ArrowRight, ChevronLeft, Loader2, MapPin, Package, ShieldCheck, Truck, Zap } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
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
    setLoading(false); setStep("otp"); setResendTimer(30);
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
    <div className="min-h-screen bg-[#f5f5f3]"
      style={{
        backgroundImage: "radial-gradient(circle, #d1d5db 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      <SiteHeader />

      {/* Card */}
      <div className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
        <div className="overflow-hidden rounded-3xl shadow-2xl border border-border flex flex-col lg:flex-row min-h-[580px]">

          {/* ── Left — Form ── */}
          <div className="flex-1 bg-white px-8 py-10 sm:px-12 sm:py-12 flex flex-col justify-center">
            {/* Badge */}
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-[#f5f5f3] px-4 py-2 text-xs font-medium text-muted-foreground">
              <MapPin className="size-3.5 text-brand shrink-0" />
              Book a delivery · Fast & reliable · Pan India
            </div>

            <p className="mt-7 text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
              {step === "otp" ? "Verification" : step === "success" ? "All done" : "Welcome back"}
            </p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-foreground">
              {step === "success" ? "You're in!" : step === "otp" ? "Enter OTP" : "Sign in"}
            </h1>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {step === "success"
                ? "Redirecting you to booking…"
                : step === "otp"
                ? `A 6-digit code was sent to +91 ${phone}. Keep this tab open.`
                : "No password needed. Enter your mobile number and we'll send a one-time code."}
            </p>

            <div className="mt-8 max-w-sm space-y-4">

              {/* Phone step */}
              {step === "phone" && (
                <>
                  <div>
                    <label className="text-sm font-semibold text-foreground">
                      Mobile number <span className="text-red-500">*</span>
                    </label>
                    <div className="mt-1.5 flex overflow-hidden rounded-xl border border-border bg-white shadow-sm focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/15 transition-all">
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
                        className="flex-1 bg-transparent px-4 py-3 text-sm font-semibold outline-none placeholder:font-normal placeholder:text-muted-foreground/60"
                      />
                    </div>
                    {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
                    <p className="mt-1.5 text-xs text-muted-foreground">We'll send a 6-digit OTP to this number.</p>
                  </div>

                  <button
                    onClick={handleSendOtp}
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-3 text-sm font-bold text-white shadow-lg shadow-brand/25 transition-all hover:opacity-90 disabled:opacity-50"
                  >
                    {loading ? <Loader2 className="size-4 animate-spin" /> : <><ArrowRight className="size-4" /> Send OTP</>}
                  </button>
                </>
              )}

              {/* OTP step */}
              {step === "otp" && (
                <>
                  <div>
                    <label className="text-sm font-semibold text-foreground">
                      6-digit OTP <span className="text-red-500">*</span>
                    </label>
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
                          className="flex-1 aspect-square rounded-xl border border-border bg-white text-center text-xl font-extrabold shadow-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/15 transition-all"
                        />
                      ))}
                    </div>
                    {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
                  </div>

                  <button
                    onClick={handleVerify}
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-3 text-sm font-bold text-white shadow-lg shadow-brand/25 transition-all hover:opacity-90 disabled:opacity-50"
                  >
                    {loading ? <Loader2 className="size-4 animate-spin" /> : <><ShieldCheck className="size-4" /> Verify & Continue</>}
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

              {/* Success */}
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
              <p className="mt-8 max-w-sm text-xs text-muted-foreground">
                By continuing, you accept our{" "}
                <Link to="/terms-and-conditions" className="font-semibold text-foreground underline underline-offset-2">Terms and Conditions</Link>
                {" "}and{" "}
                <Link to="/privacy-policy" className="font-semibold text-foreground underline underline-offset-2">Privacy Policy</Link>.
              </p>
            )}
          </div>

          {/* ── Right — Brand panel ── */}
          <div className="relative hidden lg:flex lg:w-[46%] flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-500 via-blue-600 to-blue-800 p-12 text-white">
            {/* Subtle decorative lines */}
            <svg className="absolute inset-0 size-full opacity-10" viewBox="0 0 400 600" fill="none" aria-hidden="true">
              <line x1="380" y1="0" x2="320" y2="600" stroke="white" strokeWidth="1"/>
              <line x1="420" y1="0" x2="360" y2="600" stroke="white" strokeWidth="1"/>
            </svg>

            {/* Top */}
            <div className="relative">
              <BookfleetLogoWhite className="h-9 w-auto" />

              <div className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold backdrop-blur-sm">
                Book in 2 min · Pan India
              </div>

              <h2 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight">
                Move anything,<br />
                <span className="italic text-blue-200">anytime.</span>
              </h2>

              <p className="mt-3 text-sm text-blue-100/80">Built for</p>

              <div className="mt-1.5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-sm">
                individuals &amp; businesses
              </div>

              <ul className="mt-8 space-y-3.5">
                {[
                  { icon: Zap,         text: "Book a delivery in under 2 minutes" },
                  { icon: MapPin,      text: "Live tracking from pickup to doorstep" },
                  { icon: Truck,       text: "Bike, auto, pickup or mini truck" },
                  { icon: Package,     text: "Transparent pricing — no hidden charges" },
                  { icon: ShieldCheck, text: "Verified delivery partners only" },
                ].map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-center gap-3 text-sm">
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/15">
                      <Icon className="size-4" />
                    </span>
                    {text}
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom */}
            <p className="relative text-xs text-white/35 mt-8">© {new Date().getFullYear()} Bookfleet Technologies Pvt. Ltd.</p>
          </div>

        </div>
      </div>
    </div>
  );
}

function BookfleetLogoWhite({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 72" className={className} aria-label="Bookfleet">
      <path d="M18 14 L34 36 L18 58" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M32 14 L48 36 L32 58" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M46 14 L62 36 L46 58" fill="none" stroke="#ffffff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/>
      <text x="76" y="52" fontFamily="Geist, ui-sans-serif, system-ui, sans-serif" fontWeight="800" fontSize="44" fill="#ffffff" fontStyle="italic">book</text>
      <text x="182" y="52" fontFamily="Geist, ui-sans-serif, system-ui, sans-serif" fontWeight="800" fontSize="44" fill="rgba(191,219,254,1)" fontStyle="italic">fleet</text>
    </svg>
  );
}
