import { X } from "lucide-react";
import { useEffect } from "react";

const CUSTOMER_APPS = {
  ios: "https://apps.apple.com/in/app/bookfleet/id6777178625",
  android: "https://play.google.com/store/apps/details?id=com.ridezipto.customer",
};

const PARTNER_APPS = {
  ios: "https://apps.apple.com/in/app/bookfleet-partner/id6778529631",
  android: "https://play.google.com/store/apps/details?id=com.ridezipto.partner",
};

interface AppDownloadModalProps {
  type: "customer" | "partner";
  onClose: () => void;
}

export function AppDownloadModal({ type, onClose }: AppDownloadModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const isCustomer = type === "customer";

  return (
    <div
      className="fixed inset-0 z-[200] flex items-end justify-center sm:items-center"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Sheet */}
      <div className="relative z-10 w-full max-w-sm rounded-t-3xl bg-card px-6 pb-10 pt-6 shadow-2xl sm:rounded-3xl">
        {/* Handle */}
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-border sm:hidden" />

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 grid size-8 place-items-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-muted/80"
          aria-label="Close"
        >
          <X className="size-4" />
        </button>

        {/* Icon */}
        <div className="mx-auto mb-4 grid size-16 place-items-center rounded-2xl bg-brand/10 ring-1 ring-brand/20">
          <svg viewBox="0 0 40 40" className="size-9" fill="none">
            {isCustomer ? (
              /* Package icon */
              <>
                <rect x="6" y="14" width="28" height="20" rx="3" fill="currentColor" className="text-brand/20" />
                <path d="M6 18h28M14 14l3-6h6l3 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-brand" />
                <path d="M20 14v20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-brand/50" />
              </>
            ) : (
              /* Scooter / partner icon */
              <>
                <circle cx="12" cy="29" r="4" fill="currentColor" className="text-brand" />
                <circle cx="28" cy="29" r="4" fill="currentColor" className="text-brand" />
                <path d="M8 29h-2l3-10h8l4 7h7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-brand" />
                <path d="M20 10h6l2 9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="text-brand/60" />
              </>
            )}
          </svg>
        </div>

        <h2 className="text-center text-xl font-extrabold">
          {isCustomer ? "Get the Bookfleet App" : "Download Partner App"}
        </h2>
        <p className="mt-1 text-center text-sm text-muted-foreground">
          {isCustomer
            ? "Book deliveries on the go. Available on iOS & Android."
            : "Start earning with Bookfleet. Available on iOS & Android."}
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <a
            href={isCustomer ? CUSTOMER_APPS.ios : PARTNER_APPS.ios}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-border bg-background px-4 py-3 transition-colors hover:bg-muted"
          >
            <svg viewBox="0 0 24 24" className="size-7 shrink-0 fill-current" aria-hidden="true">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            <div className="text-left leading-tight">
              <p className="text-[10px] text-muted-foreground">Download on the</p>
              <p className="text-sm font-bold">App Store</p>
            </div>
          </a>

          <a
            href={isCustomer ? CUSTOMER_APPS.android : PARTNER_APPS.android}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-border bg-background px-4 py-3 transition-colors hover:bg-muted"
          >
            <svg viewBox="0 0 24 24" className="size-7 shrink-0 fill-current" aria-hidden="true">
              <path d="M3 20.5v-17c0-.59.34-1.11.84-1.35L13.69 12 3.84 21.85C3.34 21.61 3 21.09 3 20.5zm13.81-5.38L6.05 21.34l8.49-8.49 2.27 2.27zM20.16 10.81c.34.27.59.69.59 1.19s-.22.9-.57 1.18l-2.29 1.32-2.5-2.5 2.5-2.5 2.27 1.31zM6.05 2.66l10.76 6.22-2.27 2.27-8.49-8.49z" />
            </svg>
            <div className="text-left leading-tight">
              <p className="text-[10px] text-muted-foreground">Get it on</p>
              <p className="text-sm font-bold">Google Play</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
