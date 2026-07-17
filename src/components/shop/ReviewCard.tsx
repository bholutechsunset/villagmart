// components/shop/ReviewCard.tsx

import "animate.css";
import {
  CalendarDays,
  CheckCircle2,
  MessageCircle,
  Star,
  ThumbsUp,
} from "lucide-react";

export interface Review {
  id: number;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  helpful: number;
  verified: boolean;
  avatar?: string;
}

interface ReviewCardProps {
  review: Review;
}

const ReviewCard = ({ review }: ReviewCardProps) => {
  const handleHelpful = () => {
    console.log("Helpful clicked:", review);
  };

  return (
    <div className="animate__animated animate__fadeInUp rounded-3xl bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Header */}

      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          {/* Avatar */}

          {review.avatar ? (
            <img
              src={review.avatar}
              alt={review.customerName}
              className="h-14 w-14 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-xl font-bold text-green-700">
              {review.customerName
                .charAt(0)
                .toUpperCase()}
            </div>
          )}

          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-gray-900">
                {review.customerName}
              </h3>

              {review.verified && (
                <CheckCircle2
                  size={17}
                  className="text-green-600"
                />
              )}
            </div>

            {/* Rating */}

            <div className="mt-2 flex items-center gap-1">
              {Array.from({ length: 5 }).map(
                (_, index) => (
                  <Star
                    key={index}
                    size={17}
                    className={
                      index < review.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }
                  />
                )
              )}
            </div>
          </div>
        </div>

        {/* Verified */}

        {review.verified && (
          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
            Verified
          </span>
        )}
      </div>

      {/* Comment */}

      <div className="mt-6 flex gap-3">
        <MessageCircle
          size={22}
          className="mt-1 shrink-0 text-green-600"
        />

        <p className="leading-7 text-gray-600">
          {review.comment}
        </p>
      </div>

      {/* Footer */}

      <div className="mt-6 flex flex-col justify-between gap-4 border-t pt-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <CalendarDays size={16} />

          {review.date}
        </div>

        <button
          type="button"
          onClick={handleHelpful}
          className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 px-4 py-2 text-sm font-semibold transition hover:border-green-600 hover:bg-green-50"
        >
          <ThumbsUp size={16} />

          Helpful ({review.helpful})
        </button>
      </div>
    </div>
  );
};

export default ReviewCard;