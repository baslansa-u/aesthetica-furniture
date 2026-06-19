import { Star } from "lucide-react";
import type { Review } from "@/types/product";

const STATIC_REVIEWS: Review[] = [
  {
    id: "1",
    rating: 5,
    title: "Exceeded every expectation.",
    body: "The modularity is truly seamless. We changed the configuration three times before settling on the perfect layout. The bouclé fabric is incredibly durable yet feels like pure luxury.",
    verified: true,
    createdAt: new Date("2024-03-01"),
    user: { name: "ELEANOR V.", image: null },
  },
  {
    id: "2",
    rating: 4,
    title: "Architectural and comfortable.",
    body: "It's rare to find a piece that looks this sculptural but is actually comfortable enough for daily use. The deep seating is perfect. Delivery was professional and white-glove as promised.",
    verified: true,
    createdAt: new Date("2024-01-15"),
    user: { name: "JULIAN R.", image: null },
  },
];

interface ReviewsProps {
  reviews?: Review[];
  averageRating?: number;
  totalReviews?: number;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={18}
          strokeWidth={1}
          fill={i < rating ? "currentColor" : "none"}
          className="text-(--color-primary)"
        />
      ))}
    </div>
  );
}

export function Reviews({
  reviews = STATIC_REVIEWS,
  averageRating = 4.9,
  totalReviews = 124,
}: ReviewsProps) {
  return (
    <section
      className="mt-[120px] max-w-[800px] mx-auto px-5 md:px-0 pb-[120px]"
      id="reviews"
    >
      <div className="text-center mb-16">
        <h2 className="text-headline-md text-(--color-primary) mb-4">
          Client Experience
        </h2>
        <div className="flex justify-center items-center gap-2 mb-2">
          <StarRating rating={Math.round(averageRating)} />
          <span className="text-label-caps text-(--color-on-surface-variant)">
            {averageRating.toFixed(1)} / 5.0 BASED ON {totalReviews} REVIEWS
          </span>
        </div>
      </div>

      <div className="space-y-12">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="border-b border-(--color-outline-variant)/30 pb-12"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-label-caps text-(--color-primary) mb-1">
                  {review.user.name}
                </p>
                <p className="text-[10px] text-label-caps text-(--color-on-surface-variant)">
                  {review.verified && "VERIFIED BUYER • "}
                  {new Date(review.createdAt).toLocaleString("en-US", {
                    month: "short",
                    year: "numeric",
                  }).toUpperCase()}
                </p>
              </div>
              <StarRating rating={review.rating} />
            </div>
            <h4 className="text-headline-sm text-(--color-primary) mb-3">
              {review.title}
            </h4>
            <p className="text-body-md text-(--color-on-surface-variant)">
              {review.body}
            </p>
          </div>
        ))}

        <div className="text-center">
          <button className="text-label-caps text-(--color-primary) border-b border-(--color-primary) pb-1 hover:opacity-60 transition-opacity">
            LOAD MORE REVIEWS
          </button>
        </div>
      </div>
    </section>
  );
}
