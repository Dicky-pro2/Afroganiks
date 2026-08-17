export function ProductSkeleton() {
  return (
    <div className="animate-pulse rounded-xl border border-forest-900/10 bg-white p-4">
      <div className="aspect-[4/3] rounded-lg bg-forest-100" />
      <div className="mt-4 h-3 w-24 rounded bg-forest-100" />
      <div className="mt-3 h-5 w-3/4 rounded bg-forest-100" />
      <div className="mt-4 h-10 rounded bg-forest-100" />
    </div>
  );
}
