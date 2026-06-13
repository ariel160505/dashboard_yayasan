import Sidebar from "@/components/Sidebar";

function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded bg-slate-200 ${className ?? ""}`}
    />
  );
}

export default function Loading() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="ml-60 flex-1 px-8 py-8">
        {/* Header skeleton */}
        <div className="mb-8 flex flex-col gap-2">
          <Skeleton className="h-7 w-48" />
          <Skeleton className="h-4 w-72" />
        </div>

        {/* Toolbar skeleton */}
        <div className="mb-4 flex items-center justify-between">
          <Skeleton className="h-9 w-64" />
          <Skeleton className="h-4 w-24" />
        </div>

        {/* Table skeleton */}
        <div className="rounded-xl border border-border bg-white overflow-hidden">
          {/* Header row */}
          <div className="flex gap-0 border-b border-border bg-slate-50 px-4 py-3">
            {[120, 100, 150, 90, 110].map((w, i) => (
              <div key={i} className="mr-8">
                <Skeleton className={`h-3 w-[${w}px]`} />
              </div>
            ))}
          </div>
          {/* Data rows */}
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="flex gap-0 border-b border-border last:border-0 px-4 py-3"
            >
              {[120, 100, 150, 90, 110].map((w, j) => (
                <div key={j} className="mr-8">
                  <Skeleton className={`h-4 w-[${w}px]`} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
