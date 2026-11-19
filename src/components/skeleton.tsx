import { cn } from "@/lib/utils";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-xl bg-muted",
        className,
      )}
    />
  );
}

export function PageSkeleton() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white">
      <DotLottieReact
        src="https://lottie.host/f183bfe6-e2de-4bbe-aa7e-83a2e35998b2/vU5KRMaGTF.lottie"
        loop
        autoplay
        style={{ width: "220px", height: "220px" }}
      />
      <p className="mt-2 text-sm font-semibold text-muted-foreground tracking-wide">
        Loading…
      </p>
    </div>
  );
}
