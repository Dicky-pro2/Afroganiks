import { Star } from "lucide-react";

export function Rating({ rating, reviews }: { rating: number; reviews?: number }) {
  return (
    <div className="flex items-center gap-1 text-xs font-bold text-charcoal/70" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={`h-3.5 w-3.5 ${index < Math.round(rating) ? "fill-gold text-gold" : "text-charcoal/20"}`}
        />
      ))}
      {reviews ? <span className="ml-1">({reviews})</span> : null}
    </div>
  );
}
