// components/shop/ShopReviews.tsx

import "animate.css";
import { MessageSquare, Star } from "lucide-react";
import ReviewCard, { type Review } from "./ReviewCard";

const reviews: Review[] = [
  {
    id: 1,
    customerName: "Rahul Sharma",
    rating: 5,
    comment:
      "Excellent quality products and very fast delivery. Highly recommended!",
    date: "12 Jul 2026",
    helpful: 18,
    verified: true,
  },
  {
    id: 2,
    customerName: "Priya Verma",
    rating: 4,
    comment:
      "Fresh vegetables and groceries. Packaging was really good.",
    date: "10 Jul 2026",
    helpful: 11,
    verified: true,
  },
  {
    id: 3,
    customerName: "Amit Singh",
    rating: 5,
    comment:
      "Best local shop on VillageMart. Prices are affordable and delivery is always on time.",
    date: "07 Jul 2026",
    helpful: 24,
    verified: true,
  },
  {
    id: 4,
    customerName: "Neha Gupta",
    rating: 4,
    comment:
      "Customer support was helpful and products were exactly as shown.",
    date: "05 Jul 2026",
    helpful: 9,
    verified: false,
  },
  {
    id: 5,
    customerName: "Vikas Kumar",
    rating: 5,
    comment:
      "Amazing shopping experience. Will definitely order again.",
    date: "02 Jul 2026",
    helpful: 15,
    verified: true,
  },
  {
    id: 6,
    customerName: "Sneha Patel",
    rating: 5,
    comment:
      "Very clean packaging and fresh products. Highly satisfied.",
    date: "29 Jun 2026",
    helpful: 13,
    verified: true,
  },
];

const ShopReviews = () => {
  const averageRating =
    (
      reviews.reduce(
        (total, review) => total + review.rating,
        0
      ) / reviews.length
    ).toFixed(1);

  const handleWriteReview = () => {
    console.log("Write Review");
  };

  return (
    <section className="animate__animated animate__fadeInUp py-16">
      {/* Header */}

      <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            Customer Reviews
          </h2>

          <p className="mt-2 text-gray-500">
            Read what customers are saying about this shop.
          </p>
        </div>

        <button
          type="button"
          onClick={handleWriteReview}
          className="rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
        >
          Write Review
        </button>
      </div>

      {/* Rating Summary */}

      <div className="mb-10 rounded-3xl bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-5xl font-bold text-green-600">
              {averageRating}
            </p>

            <div className="mt-3 flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={20}
                  className={
                    index < Math.round(Number(averageRating))
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  }
                />
              ))}
            </div>

            <p className="mt-2 text-gray-500">
              Based on {reviews.length} Reviews
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-green-50 px-6 py-5">
            <MessageSquare className="text-green-600" />

            <div>
              <h3 className="font-semibold text-gray-900">
                Trusted Customer Feedback
              </h3>

              <p className="text-sm text-gray-500">
                Reviews from verified VillageMart customers.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Review List */}

      <div className="space-y-6">
        {reviews.map((review) => (
          <ReviewCard
            key={review.id}
            review={review}
          />
        ))}
      </div>
    </section>
  );
};

export default ShopReviews;