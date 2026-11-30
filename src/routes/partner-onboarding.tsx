import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Button as StatefulButton } from "@/components/ui/stateful-button";
import SpotlightCard from "@/components/ui/spotlight-card";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CheckCircle2,
  IdCard,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CITIES } from "@/lib/porter-data";

export const Route = createFileRoute("/partner-onboarding")({
  head: () => ({
    meta: [
      { title: "Delivery Partner Onboarding | Bookfleet" },
      {
        name: "description",
        content:
          "Complete your Bookfleet delivery partner registration. Submit your details, vehicle info and KYC documents to get started.",
      },
      { property: "og:title", content: "Delivery Partner Onboarding | Bookfleet" },
    ],
  }),
  component: PartnerOnboardingPage,
});

const VEHICLE_OPTIONS = ["Bike", "Scooty", "Auto", "Pickup", "Mini Truck"];

const STEPS = [
  { id: 1, label: "Personal Details" },
  { id: 2, label: "Vehicle Details" },
  { id: 3, label: "KYC Documents" },
];

function PartnerOnboardingPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const form1Ref = useRef<HTMLFormElement>(null);
  const form2Ref = useRef<HTMLFormElement>(null);
  const form3Ref = useRef<HTMLFormElement>(null);

  // Step 1
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState(CITIES[0] ?? "");
  const [cityInput, setCityInput] = useState("");

  // Step 2
  const [vehicle, setVehicle] = useState(VEHICLE_OPTIONS[0]!);
  const [vehicleNumber, setVehicleNumber] = useState("");

  // Step 3
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [aadhaarFront, setAadhaarFront] = useState<string | null>(null);
  const [aadhaarBack, setAadhaarBack] = useState<string | null>(null);
  const [drivingLicence, setDrivingLicence] = useState<string | null>(null);

  const profilePhotoRef = useRef<HTMLInputElement>(null);
  const aadhaarFrontRef = useRef<HTMLInputElement>(null);
  const aadhaarBackRef = useRef<HTMLInputElement>(null);
  const drivingLicenceRef = useRef<HTMLInputElement>(null);

  function handleFileChange(
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (val: string | null) => void,
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setter(reader.result as string);
    reader.readAsDataURL(file);
  }

  function handleNext() {
    setStep((s) => s + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleSubmit() {
    toast.success("Application received!", {
      description: `Thanks ${name}, our team will contact you shortly to complete your onboarding.`,
    });
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (submitted) {
    return (
      <div className="min-h-screen">
        <SiteHeader />
        <main className="container-page flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
          <CheckCircle2 className="size-16 text-brand" />
          <h1 className="mt-6 text-3xl font-extrabold">Application Submitted!</h1>
          <p className="mt-3 max-w-md text-muted-foreground">
            Thanks <span className="font-semibold text-foreground">{name}</span>! Our team
            will review your application and contact you on{" "}
            <span className="font-semibold text-foreground">{phone}</span> within 24–48 hours
            to complete your onboarding.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
            >
              Back to Home
            </Link>
            <Link
              to="/partner"
              className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3 text-sm font-semibold transition-colors hover:bg-muted"
            >
              Learn more about benefits
            </Link>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="container-page max-w-2xl py-12">
        {/* Back link */}
        <Link
          to="/partner"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Back to Partner page
        </Link>

        {/* Page title */}
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-brand">
            Delivery Partner Registration
          </p>
          <h1 className="mt-1 text-3xl font-extrabold">Complete Your Onboarding</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Fill in all three sections to submit your application.
          </p>
        </div>

        {/* Step indicator */}
        <div className="mb-10 flex items-center gap-0">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex flex-1 items-center">
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={`flex size-9 items-center justify-center rounded-full text-sm font-extrabold transition-colors ${
                    step > s.id
                      ? "bg-brand text-white"
                      : step === s.id
                        ? "bg-brand text-white ring-4 ring-brand/20"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {step > s.id ? <CheckCircle2 className="size-4" /> : s.id}
                </div>
                <span
                  className={`text-[10px] font-semibold ${step >= s.id ? "text-foreground" : "text-muted-foreground"}`}
                >
                  {s.label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={`mb-5 h-0.5 flex-1 transition-colors ${step > s.id ? "bg-brand" : "bg-border"}`}
                />
              )}
            </div>
          ))}
        </div>

        {/* ── Step 1: Personal Details ── */}
        {step === 1 && (
          <form ref={form1Ref} onSubmit={(e) => e.preventDefault()} className="space-y-5">
            <SectionCard title="Personal Details" subtitle="Basic information about you.">
              <div>
                <FieldLabel>Full Name</FieldLabel>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-ring"
                />
              </div>
              <div>
                <FieldLabel>Mobile Number</FieldLabel>
                <input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  pattern="[0-9]{10}"
                  className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-ring"
                />
              </div>
              <div>
                <FieldLabel>City</FieldLabel>
                {CITIES.length > 0 ? (
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-ring"
                  >
                    {CITIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    required
                    value={cityInput}
                    onChange={(e) => setCityInput(e.target.value)}
                    placeholder="Your city"
                    className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-ring"
                  />
                )}
              </div>
            </SectionCard>
            <StatefulButton
              type="button"
              className="w-full rounded-xl py-3.5 text-sm font-bold"
              onClick={() => {
                if (!form1Ref.current?.reportValidity()) return;
                return new Promise<void>((resolve) => { handleNext(); setTimeout(resolve, 400); });
              }}
            >
              Continue to Vehicle Details
            </StatefulButton>
          </form>
        )}

        {/* ── Step 2: Vehicle Details ── */}
        {step === 2 && (
          <form ref={form2Ref} onSubmit={(e) => e.preventDefault()} className="space-y-5">
            <SectionCard title="Vehicle Details" subtitle="Your vehicle type and registration number.">
              <div>
                <FieldLabel>Vehicle Type</FieldLabel>
                <select
                  value={vehicle}
                  onChange={(e) => { setVehicle(e.target.value); setVehicleNumber(""); }}
                  className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:border-ring"
                >
                  {VEHICLE_OPTIONS.map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </div>
              <div>
                <FieldLabel>Vehicle Registration Number</FieldLabel>
                <input
                  required
                  value={vehicleNumber}
                  onChange={(e) => setVehicleNumber(e.target.value.toUpperCase())}
                  placeholder="e.g. OD 05 AB 1234"
                  maxLength={13}
                  className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 font-mono text-sm uppercase tracking-wider outline-none focus:border-ring placeholder:normal-case placeholder:tracking-normal"
                />
                <p className="mt-1.5 text-[10px] text-muted-foreground">
                  Enter the registration number exactly as on your RC book.
                </p>
              </div>
            </SectionCard>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex items-center gap-2 rounded-xl border border-border px-5 py-3.5 text-sm font-semibold transition-colors hover:bg-muted"
              >
                <ArrowLeft className="size-4" /> Back
              </button>
              <StatefulButton
                type="button"
                className="flex-1 rounded-xl py-3.5 text-sm font-bold"
                onClick={() => {
                  if (!form2Ref.current?.reportValidity()) return;
                  return new Promise<void>((resolve) => { handleNext(); setTimeout(resolve, 400); });
                }}
              >
                Continue to KYC Documents
              </StatefulButton>
            </div>
          </form>
        )}

        {/* ── Step 3: KYC Documents ── */}
        {step === 3 && (
          <form ref={form3Ref} onSubmit={(e) => e.preventDefault()} className="space-y-5">
            <SectionCard
              title="KYC Documents"
              subtitle="Upload clear, well-lit photos. Accepted formats: JPG, PNG, WEBP."
            >
              <div className="grid grid-cols-2 gap-4">
                <DocUpload
                  label="Profile Photo"
                  hint="Clear face photo"
                  icon={Camera}
                  preview={profilePhoto}
                  inputRef={profilePhotoRef}
                  onChange={(e) => handleFileChange(e, setProfilePhoto)}
                  onClear={() => { setProfilePhoto(null); if (profilePhotoRef.current) profilePhotoRef.current.value = ""; }}
                />
                <DocUpload
                  label="Aadhaar — Front"
                  hint="Front side of Aadhaar"
                  icon={IdCard}
                  preview={aadhaarFront}
                  inputRef={aadhaarFrontRef}
                  onChange={(e) => handleFileChange(e, setAadhaarFront)}
                  onClear={() => { setAadhaarFront(null); if (aadhaarFrontRef.current) aadhaarFrontRef.current.value = ""; }}
                />
                <DocUpload
                  label="Aadhaar — Back"
                  hint="Back side of Aadhaar"
                  icon={IdCard}
                  preview={aadhaarBack}
                  inputRef={aadhaarBackRef}
                  onChange={(e) => handleFileChange(e, setAadhaarBack)}
                  onClear={() => { setAadhaarBack(null); if (aadhaarBackRef.current) aadhaarBackRef.current.value = ""; }}
                />
                <DocUpload
                  label="Driving Licence"
                  hint="Front side of DL"
                  icon={Upload}
                  preview={drivingLicence}
                  inputRef={drivingLicenceRef}
                  onChange={(e) => handleFileChange(e, setDrivingLicence)}
                  onClear={() => { setDrivingLicence(null); if (drivingLicenceRef.current) drivingLicenceRef.current.value = ""; }}
                />
              </div>

              {/* Summary of previous steps */}
              <div className="mt-2 rounded-xl border border-border bg-muted/40 px-4 py-3">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  Your details
                </p>
                <div className="space-y-1 text-sm">
                  <p><span className="text-muted-foreground">Name:</span> <span className="font-semibold">{name}</span></p>
                  <p><span className="text-muted-foreground">Mobile:</span> <span className="font-semibold">{phone}</span></p>
                  <p><span className="text-muted-foreground">City:</span> <span className="font-semibold">{CITIES.length > 0 ? city : cityInput}</span></p>
                  <p><span className="text-muted-foreground">Vehicle:</span> <span className="font-semibold">{vehicle} — {vehicleNumber}</span></p>
                </div>
              </div>
            </SectionCard>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="flex items-center gap-2 rounded-xl border border-border px-5 py-3.5 text-sm font-semibold transition-colors hover:bg-muted"
              >
                <ArrowLeft className="size-4" /> Back
              </button>
              <StatefulButton
                type="button"
                className="flex-1 rounded-xl py-3.5 text-sm font-bold"
                onClick={() => {
                  if (!form3Ref.current?.reportValidity()) return;
                  return new Promise<void>((resolve) => {
                    toast.success("Application received!", { description: `Thanks ${name}, our team will contact you shortly to complete your onboarding.` });
                    setSubmitted(true);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                    setTimeout(resolve, 400);
                  });
                }}
              >
                Submit Application
              </StatefulButton>
            </div>
            <p className="text-center text-[11px] text-muted-foreground">
              By submitting you agree to the{" "}
              <Link to="/rider-terms" className="text-brand underline-offset-2 hover:underline">
                Delivery Partner Agreement
              </Link>{" "}
              and{" "}
              <Link to="/rider-privacy-policy" className="text-brand underline-offset-2 hover:underline">
                Rider Privacy Policy
              </Link>
              .
            </p>
          </form>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

function SectionCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <SpotlightCard theme="light" style={{ padding: '1.5rem', borderRadius: '1rem' }}>
      <h2 className="text-lg font-extrabold">{title}</h2>
      <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>
      <div className="mt-5 space-y-4">{children}</div>
    </SpotlightCard>
  );
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground">
      {children}
    </label>
  );
}

function DocUpload({
  label,
  hint,
  icon: Icon,
  preview,
  inputRef,
  onChange,
  onClear,
}: {
  label: string;
  hint: string;
  icon: React.ElementType;
  preview: string | null;
  inputRef: React.RefObject<HTMLInputElement | null>;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClear: () => void;
}) {
  return (
    <div>
      <p className="mb-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className={`relative flex h-28 w-full flex-col items-center justify-center gap-1.5 overflow-hidden rounded-xl border-2 border-dashed transition-colors ${
          preview
            ? "border-brand/40 bg-brand/5"
            : "border-input bg-background hover:border-brand/40 hover:bg-brand/5"
        }`}
      >
        {preview ? (
          <img src={preview} alt={label} className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <>
            <Icon className="size-6 text-muted-foreground" />
            <span className="text-[10px] font-semibold text-muted-foreground">Tap to upload</span>
            <span className="text-[9px] text-muted-foreground/60">{hint}</span>
          </>
        )}
        {preview && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity hover:opacity-100">
            <span className="text-[11px] font-semibold text-white">Change photo</span>
          </div>
        )}
      </button>
      {preview && (
        <button
          type="button"
          onClick={onClear}
          className="mt-1 w-full text-center text-[10px] text-muted-foreground underline-offset-2 hover:text-red-500 hover:underline"
        >
          Remove
        </button>
      )}
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={onChange} />
    </div>
  );
}
