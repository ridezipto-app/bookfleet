import { useState, useRef, useEffect } from "react";
import { useRouter } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, Loader2, Phone, ShieldCheck, User } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/api";

type Step = "phone" | "otp" | "name" | "success";

export function AuthModal() {
  const { isAuthOpen, closeAuth, setUser, pendingRedirect } = useAuth();
  const router = useRouter();

  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [name, setName] = useState("");
  const [isNewUser, setIsNewUser] = useState(false);
  const [pendingTokens, setPendingTokens] = useState<{ user: { id: string; phone: string; name?: string }; access_token: string; refresh_token: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resendTimer, setResendTimer] = useState(0);

  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (isAuthOpen) {
      setStep("phone");
      setPhone("");
      setOtp(["", "", "", "", "", ""]);
      setName("");
      setIsNewUser(false);
      setPendingTokens(null);
      setError("");
      setLoading(false);
      setResendTimer(0);
    }
  }, [isAuthOpen]);

  useEffect(() => {
    if (resendTimer <= 0) return;
    const id = setTimeout(() => setResendTimer((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [resendTimer]);

  const handleSendOtp = async () => {
    if (phone.length !== 10) {
      setError("Enter a valid 10-digit mobile number.");
      return;
    }
    setError("");
    setLoading(true);
    let otpSent = false;
    try {
      // Response may be wrapped: { success, data: { isNewUser } } or plain { isNewUser }
      const res = await api.post<{ success?: boolean; data?: { isNewUser?: boolean }; isNewUser?: boolean }>("/auth/customer/login", { phone });
      const isNew = !!(res.isNewUser ?? res.data?.isNewUser);
      setIsNewUser(isNew);
      otpSent = true;
    } catch (e: any) {
      // Network errors (Failed to fetch) mean nothing was sent — stop here
      if (!e?.message || e.message === "Failed to fetch") {
        setError("Network error. Check your connection and try again.");
        setLoading(false);
        return;
      }
      // Backend errors (4xx/5xx) can still mean the OTP was dispatched before the error.
      // Advance to OTP entry and show a soft warning.
      otpSent = true;
    }
    if (otpSent) {
      setStep("otp");
      setResendTimer(60);
      setTimeout(() => otpRefs.current[0]?.focus(), 100);
    }
    setLoading(false);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const next = [...otp];
    next[index] = value.slice(-1);
    setOtp(next);
    setError("");
    if (value && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOtp = async () => {
    const code = otp.join("");
    if (code.length !== 6) {
      setError("Enter the 6-digit OTP.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await api.post<{
        user: { id: string; phone: string; name?: string };
        access_token: string;
        refresh_token: string;
      }>("/auth/verify-otp", { phone, otp: code });

      if (isNewUser && !res.user.name) {
        setPendingTokens(res);
        setStep("name");
      } else {
        setUser(res.user, res.access_token, res.refresh_token);
        setStep("success");
        setTimeout(() => {
          closeAuth();
          if (pendingRedirect) router.navigate({ to: pendingRedirect });
        }, 1200);
      }
    } catch (e: any) {
      setError(e?.message ?? "Invalid OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveName = async () => {
    if (!name.trim() || !pendingTokens) return;
    setError("");
    setLoading(true);
    try {
      localStorage.setItem("bf_access_token", pendingTokens.access_token);
      await api.put("/auth/profile", { name: name.trim() });
      const updatedUser = { ...pendingTokens.user, name: name.trim() };
      setUser(updatedUser, pendingTokens.access_token, pendingTokens.refresh_token);
      setStep("success");
      setTimeout(() => {
        closeAuth();
        if (pendingRedirect) router.navigate({ to: pendingRedirect });
      }, 1200);
    } catch {
      // If name update fails, still log in
      setUser(pendingTokens.user, pendingTokens.access_token, pendingTokens.refresh_token);
      setStep("success");
      setTimeout(() => {
        closeAuth();
        if (pendingRedirect) router.navigate({ to: pendingRedirect });
      }, 1200);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (resendTimer > 0) return;
    setOtp(["", "", "", "", "", ""]);
    setError("");
    setLoading(true);
    try {
      await api.post("/auth/customer/login", { phone });
      setResendTimer(60);
      setTimeout(() => otpRefs.current[0]?.focus(), 100);
    } catch (e: any) {
      setError(e?.message ?? "Failed to resend OTP.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isAuthOpen} onOpenChange={(o) => { if (!o) closeAuth(); }}>
      <DialogContent className="w-full max-w-sm rounded-3xl p-0 overflow-hidden border-0 shadow-2xl">

        {/* Header band */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 px-7 pt-8 pb-6 text-white">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-white/15">
              {step === "otp" || step === "success" ? (
                <ShieldCheck className="size-5" />
              ) : step === "name" ? (
                <User className="size-5" />
              ) : (
                <Phone className="size-5" />
              )}
            </span>
            <div>
              <DialogTitle className="text-lg font-extrabold leading-tight text-white">
                {step === "success" ? "You're in!" : step === "name" ? "One last thing" : step === "otp" ? "Verify OTP" : "Sign in to Bookfleet"}
              </DialogTitle>
              <DialogDescription className="text-xs text-blue-200 mt-0.5">
                {step === "success"
                  ? "Redirecting you…"
                  : step === "name"
                  ? "Tell us your name to personalise your experience"
                  : step === "otp"
                  ? `OTP sent to +91 ${phone}`
                  : "Enter your mobile number to continue"}
              </DialogDescription>
            </div>
          </div>
        </div>

        <div className="px-7 py-6 space-y-5">

          {/* ── Step: Phone ── */}
          {step === "phone" && (
            <>
              <div>
                <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                  Mobile Number
                </label>
                <div className="mt-2 flex items-center rounded-2xl border border-border bg-muted/40 overflow-hidden focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
                  <span className="px-4 py-3.5 text-sm font-bold text-foreground border-r border-border bg-background">
                    +91
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => { setPhone(e.target.value.replace(/\D/g, "")); setError(""); }}
                    onKeyDown={(e) => { if (e.key === "Enter") handleSendOtp(); }}
                    placeholder="9090029996"
                    autoFocus
                    className="flex-1 bg-transparent px-4 py-3.5 text-sm font-semibold outline-none placeholder:text-muted-foreground/50"
                  />
                </div>
                {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
              </div>

              <button
                onClick={handleSendOtp}
                disabled={loading}
                className="group flex w-full items-center justify-center gap-2.5 rounded-2xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-700 disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <>Send OTP <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" /></>
                )}
              </button>

              <p className="text-center text-xs text-muted-foreground">
                By continuing you agree to our{" "}
                <a href="/terms-and-conditions" className="text-blue-600 hover:underline">Terms</a>
                {" & "}
                <a href="/privacy-policy" className="text-blue-600 hover:underline">Privacy Policy</a>
              </p>
            </>
          )}

          {/* ── Step: OTP ── */}
          {step === "otp" && (
            <>
              <div>
                <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                  Enter 6-digit OTP
                </label>
                <div className="mt-3 flex gap-2 justify-between">
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      ref={(el) => { otpRefs.current[i] = el; }}
                      type="tel"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(i, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(i, e)}
                      className="size-11 rounded-xl border border-border bg-muted/40 text-center text-lg font-extrabold outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                    />
                  ))}
                </div>
                {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
              </div>

              <button
                onClick={handleVerifyOtp}
                disabled={loading}
                className="group flex w-full items-center justify-center gap-2.5 rounded-2xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-700 disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <>Verify & Continue <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" /></>
                )}
              </button>

              <div className="flex items-center justify-between text-xs">
                <button
                  onClick={() => setStep("phone")}
                  className="flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ChevronLeft className="size-3.5" /> Change number
                </button>
                <button
                  onClick={handleResend}
                  disabled={resendTimer > 0}
                  className="text-blue-600 font-semibold disabled:text-muted-foreground disabled:cursor-not-allowed transition-colors"
                >
                  {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend OTP"}
                </button>
              </div>
            </>
          )}

          {/* ── Step: Name (new users) ── */}
          {step === "name" && (
            <>
              <div>
                <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                  Your Name
                </label>
                <div className="mt-2 flex items-center rounded-2xl border border-border bg-muted/40 overflow-hidden focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
                  <span className="px-4 py-3.5 border-r border-border bg-background">
                    <User className="size-4 text-muted-foreground" />
                  </span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => { setName(e.target.value); setError(""); }}
                    onKeyDown={(e) => { if (e.key === "Enter") handleSaveName(); }}
                    placeholder="e.g. Ravi Kumar"
                    autoFocus
                    className="flex-1 bg-transparent px-4 py-3.5 text-sm font-semibold outline-none placeholder:text-muted-foreground/50"
                  />
                </div>
                {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
              </div>
              <button
                onClick={handleSaveName}
                disabled={loading || !name.trim()}
                className="group flex w-full items-center justify-center gap-2.5 rounded-2xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-700 disabled:opacity-60"
              >
                {loading ? <Loader2 className="size-4 animate-spin" /> : <>Continue <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" /></>}
              </button>
              <button
                onClick={() => { if (pendingTokens) { setUser(pendingTokens.user, pendingTokens.access_token, pendingTokens.refresh_token); setStep("success"); setTimeout(() => { closeAuth(); if (pendingRedirect) router.navigate({ to: pendingRedirect }); }, 1200); } }}
                className="w-full text-center text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                Skip for now
              </button>
            </>
          )}

          {/* ── Step: Success ── */}
          {step === "success" && (
            <div className="flex flex-col items-center gap-3 py-4 text-center">
              <div className="grid size-16 place-items-center rounded-full bg-green-100">
                <ShieldCheck className="size-8 text-green-600" />
              </div>
              <p className="font-bold text-foreground">Verified successfully!</p>
              <p className="text-sm text-muted-foreground">Taking you to booking…</p>
            </div>
          )}

        </div>
      </DialogContent>
    </Dialog>
  );
}
