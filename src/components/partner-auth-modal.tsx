import { useState, useRef, useEffect } from "react";
import { ArrowRight, ChevronLeft, Loader2, Phone, ShieldCheck, User } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { api } from "@/lib/api";
import { toast } from "sonner";

type Step = "phone" | "otp" | "name" | "success";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function PartnerAuthModal({ open, onClose }: Props) {
  const [step, setStep] = useState<Step>("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resendTimer, setResendTimer] = useState(0);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (open) {
      setStep("phone"); setPhone(""); setOtp(["", "", "", "", "", ""]);
      setName(""); setError(""); setLoading(false); setResendTimer(0);
    }
  }, [open]);

  useEffect(() => {
    if (resendTimer <= 0) return;
    const id = setTimeout(() => setResendTimer((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [resendTimer]);

  const handleSendOtp = async () => {
    if (phone.length !== 10) { setError("Enter a valid 10-digit mobile number."); return; }
    setError(""); setLoading(true);
    try {
      await api.post("/auth/driver/register", { phone, role: "driver" });
      setStep("otp"); setResendTimer(60);
      setTimeout(() => otpRefs.current[0]?.focus(), 100);
    } catch (e: any) {
      setError(e?.message ?? "Failed to send OTP. Try again.");
    } finally { setLoading(false); }
  };

  const handleVerifyOtp = async () => {
    const code = otp.join("");
    if (code.length !== 6) { setError("Enter the 6-digit OTP."); return; }
    setError(""); setLoading(true);
    try {
      const res = await api.post<{ access_token: string; user: { id: string } }>(
        "/auth/verify-otp", { phone, otp: code, role: "driver" }
      );
      localStorage.setItem("bf_driver_token", res.access_token);
      setStep("name");
    } catch (e: any) {
      setError(e?.message ?? "Invalid OTP. Please try again.");
    } finally { setLoading(false); }
  };

  const handleSaveName = async () => {
    if (!name.trim()) return;
    setError(""); setLoading(true);
    try {
      await api.put("/auth/profile", { name: name.trim() });
      setStep("success");
      setTimeout(() => {
        onClose();
        toast.success("Registration submitted!", {
          description: "Our team will review your application and contact you shortly.",
        });
      }, 1800);
    } catch {
      setStep("success");
      setTimeout(() => {
        onClose();
        toast.success("Registration submitted!");
      }, 1800);
    } finally { setLoading(false); }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const next = [...otp]; next[index] = value.slice(-1); setOtp(next); setError("");
    if (value && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) otpRefs.current[index - 1]?.focus();
  };

  const titles: Record<Step, string> = {
    phone: "Become a Delivery Partner",
    otp: "Verify OTP",
    name: "Your Name",
    success: "Application Submitted!",
  };

  const descriptions: Record<Step, string> = {
    phone: "Enter your mobile number to get started",
    otp: `OTP sent to +91 ${phone}`,
    name: "Tell us your name to complete registration",
    success: "We'll review your application and contact you",
  };

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent className="w-full max-w-sm rounded-3xl p-0 overflow-hidden border-0 shadow-2xl">

        {/* Header */}
        <div className="bg-gradient-to-br from-green-600 to-green-800 px-7 pt-8 pb-6 text-white">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-2xl bg-white/15">
              {step === "otp" || step === "success" ? <ShieldCheck className="size-5" /> :
               step === "name" ? <User className="size-5" /> : <Phone className="size-5" />}
            </span>
            <div>
              <DialogTitle className="text-lg font-extrabold leading-tight text-white">
                {titles[step]}
              </DialogTitle>
              <DialogDescription className="text-xs text-green-200 mt-0.5">
                {descriptions[step]}
              </DialogDescription>
            </div>
          </div>
        </div>

        <div className="px-7 py-6 space-y-5">

          {/* Phone step */}
          {step === "phone" && (
            <>
              <div className="rounded-xl bg-green-50 border border-green-100 px-4 py-3 text-xs text-green-800">
                Join 1,200+ partners earning with Bookfleet. Register here and our team will contact you.
              </div>
              <div>
                <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Mobile Number</label>
                <div className="mt-2 flex items-center rounded-2xl border border-border bg-muted/40 overflow-hidden focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-500/20 transition-all">
                  <span className="px-4 py-3.5 text-sm font-bold border-r border-border bg-background">+91</span>
                  <input
                    type="tel" inputMode="numeric" maxLength={10} value={phone} autoFocus
                    onChange={(e) => { setPhone(e.target.value.replace(/\D/g, "")); setError(""); }}
                    onKeyDown={(e) => { if (e.key === "Enter") handleSendOtp(); }}
                    placeholder="9090029996"
                    className="flex-1 bg-transparent px-4 py-3.5 text-sm font-semibold outline-none placeholder:text-muted-foreground/50"
                  />
                </div>
                {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
              </div>
              <button onClick={handleSendOtp} disabled={loading}
                className="group flex w-full items-center justify-center gap-2.5 rounded-2xl bg-green-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-green-600/25 transition-all hover:bg-green-700 disabled:opacity-60">
                {loading ? <Loader2 className="size-4 animate-spin" /> : <>Get OTP <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" /></>}
              </button>
              <p className="text-center text-xs text-muted-foreground">
                By continuing you agree to our{" "}
                <a href="/rider-terms" className="text-green-600 hover:underline">Partner Terms</a>
              </p>
            </>
          )}

          {/* OTP step */}
          {step === "otp" && (
            <>
              <div>
                <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Enter 6-digit OTP</label>
                <div className="mt-3 flex gap-2 justify-between">
                  {otp.map((digit, i) => (
                    <input key={i} ref={(el) => { otpRefs.current[i] = el; }}
                      type="tel" inputMode="numeric" maxLength={1} value={digit}
                      onChange={(e) => handleOtpChange(i, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(i, e)}
                      className="size-11 rounded-xl border border-border bg-muted/40 text-center text-lg font-extrabold outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all"
                    />
                  ))}
                </div>
                {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
              </div>
              <button onClick={handleVerifyOtp} disabled={loading}
                className="group flex w-full items-center justify-center gap-2.5 rounded-2xl bg-green-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-green-600/25 transition-all hover:bg-green-700 disabled:opacity-60">
                {loading ? <Loader2 className="size-4 animate-spin" /> : <>Verify & Continue <ArrowRight className="size-4" /></>}
              </button>
              <div className="flex items-center justify-between text-xs">
                <button onClick={() => setStep("phone")} className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
                  <ChevronLeft className="size-3.5" /> Change number
                </button>
                <button onClick={handleSendOtp} disabled={resendTimer > 0}
                  className="text-green-600 font-semibold disabled:text-muted-foreground disabled:cursor-not-allowed">
                  {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend OTP"}
                </button>
              </div>
            </>
          )}

          {/* Name step */}
          {step === "name" && (
            <>
              <div>
                <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Full Name</label>
                <div className="mt-2 flex items-center rounded-2xl border border-border bg-muted/40 overflow-hidden focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-500/20 transition-all">
                  <span className="px-4 py-3.5 border-r border-border bg-background">
                    <User className="size-4 text-muted-foreground" />
                  </span>
                  <input type="text" value={name} autoFocus
                    onChange={(e) => { setName(e.target.value); setError(""); }}
                    onKeyDown={(e) => { if (e.key === "Enter") handleSaveName(); }}
                    placeholder="e.g. Ravi Kumar"
                    className="flex-1 bg-transparent px-4 py-3.5 text-sm font-semibold outline-none placeholder:text-muted-foreground/50"
                  />
                </div>
                {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
              </div>
              <button onClick={handleSaveName} disabled={loading || !name.trim()}
                className="group flex w-full items-center justify-center gap-2.5 rounded-2xl bg-green-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-green-600/25 transition-all hover:bg-green-700 disabled:opacity-60">
                {loading ? <Loader2 className="size-4 animate-spin" /> : <>Submit Application <ArrowRight className="size-4" /></>}
              </button>
            </>
          )}

          {/* Success step */}
          {step === "success" && (
            <div className="flex flex-col items-center gap-3 py-4 text-center">
              <div className="grid size-16 place-items-center rounded-full bg-green-100">
                <ShieldCheck className="size-8 text-green-600" />
              </div>
              <p className="font-bold text-foreground">Application Submitted!</p>
              <p className="text-sm text-muted-foreground">Our team will review your application and contact you on +91 {phone} shortly.</p>
            </div>
          )}

        </div>
      </DialogContent>
    </Dialog>
  );
}
