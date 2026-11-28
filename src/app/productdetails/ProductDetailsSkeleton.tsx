import { Skeleton } from '@/components/ui/skeleton';

export default function ProductDetailsSkeleton() {
  return (
    <div className="container mx-auto grid grid-cols-1 gap-8 p-6 md:grid-cols-2">
      {/* Product Image */}
      <div>
        <Skeleton className="h-100 w-full rounded-xl" />

        <div className="mt-4 flex gap-3">
          <Skeleton className="h-20 w-20 rounded-md" />
          <Skeleton className="h-20 w-20 rounded-md" />
          <Skeleton className="h-20 w-20 rounded-md" />
        </div>
      </div>

      {/* Product Info */}
      <div className="space-y-5">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-6 w-28" />
        <Skeleton className="h-20 w-full" />

        <div className="space-y-3">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    </div>
  );
}