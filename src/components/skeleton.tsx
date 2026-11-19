import { cn } from "@/lib/utils";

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
    <div className="min-h-screen bg-background">
      {/* Navbar skeleton */}
      <div className="sticky top-0 z-50 px-4 py-3">
        <div className="mx-auto flex max-w-[80rem] items-center justify-between rounded-2xl border border-border bg-white/80 px-6 py-3 shadow-sm backdrop-blur-md">
          <Skeleton className="h-8 w-36" />
          <div className="hidden items-center gap-6 md:flex">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-4 w-20" />
            ))}
          </div>
          <Skeleton className="h-10 w-28 rounded-full" />
        </div>
      </div>

      {/* Hero skeleton */}
      <div className="relative overflow-hidden bg-[#f4f4f2] px-4 pb-20 pt-32">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
          <Skeleton className="h-6 w-48 rounded-full" />
          <Skeleton className="h-20 w-full max-w-3xl" />
          <Skeleton className="h-12 w-3/4 max-w-2xl" />
          <Skeleton className="mt-2 h-6 w-2/3 max-w-xl" />
          <div className="mt-4 flex gap-4">
            <Skeleton className="h-12 w-40 rounded-full" />
            <Skeleton className="h-12 w-40 rounded-full" />
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-6">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-4 w-32" />
            ))}
          </div>
        </div>
      </div>

      {/* Animation area skeleton */}
      <Skeleton className="h-64 w-full rounded-none" />

      {/* Cards skeleton */}
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8 flex flex-col items-center gap-3">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-9 w-72" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="rounded-2xl border border-border bg-card p-5">
              <Skeleton className="mb-4 h-10 w-10 rounded-xl" />
              <Skeleton className="mb-2 h-5 w-32" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="mt-1 h-4 w-3/4" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
