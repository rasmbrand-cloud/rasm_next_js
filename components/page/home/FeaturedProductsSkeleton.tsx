// components/FeaturedProductsSkeleton.tsx

export default function FeaturedProductsSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="group overflow-hidden border border-border bg-card"
        >
          {/* Image */}
          <div className="relative aspect-[4/5] w-full bg-muted animate-pulse" />

          {/* Content */}
          <div className="p-4 space-y-3">
            {/* Title */}
            <div className="h-4 w-3/4 bg-muted animate-pulse rounded" />

            {/* Subtitle / Category */}
            <div className="h-3 w-1/2 bg-muted animate-pulse rounded" />

            {/* Price */}
            <div className="h-4 w-1/3 bg-muted animate-pulse rounded" />

            {/* Button */}
            <div className="pt-2">
              <div className="h-10 w-full bg-muted animate-pulse rounded" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
