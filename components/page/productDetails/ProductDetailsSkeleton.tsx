// components/ProductDetailsSkeleton.tsx

export default function ProductDetailsSkeleton() {
  return (
    <div className="max-w-7xl mx-auto py-12 grid gap-10 lg:grid-cols-2">
      {/* Image */}
      <div className="aspect-square bg-muted animate-pulse" />

      {/* Content */}
      <div className="space-y-4">
        <div className="h-6 w-3/4 bg-muted animate-pulse rounded" />
        <div className="h-4 w-1/2 bg-muted animate-pulse rounded" />
        <div className="h-6 w-1/3 bg-muted animate-pulse rounded" />

        <div className="space-y-2 pt-4">
          <div className="h-4 w-full bg-muted animate-pulse rounded" />
          <div className="h-4 w-5/6 bg-muted animate-pulse rounded" />
          <div className="h-4 w-2/3 bg-muted animate-pulse rounded" />
        </div>

        <div className="h-12 w-40 bg-muted animate-pulse rounded mt-6" />
      </div>
    </div>
  );
}
