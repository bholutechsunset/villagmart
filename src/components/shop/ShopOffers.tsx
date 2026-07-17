// components/shop/ShopOffers.tsx

import "animate.css";
import {
  ArrowRight,
  BadgePercent,
  Clock3,
  TicketPercent,
} from "lucide-react";

interface Offer {
  id: number;
  title: string;
  description: string;
  discount: string;
  coupon: string;
  validTill: string;
  background: string;
}

const offers: Offer[] = [
  {
    id: 1,
    title: "Flat 20% OFF",
    description: "Get instant discount on groceries above ₹999.",
    discount: "20% OFF",
    coupon: "SAVE20",
    validTill: "31 Dec 2026",
    background: "from-green-500 to-emerald-600",
  },
  {
    id: 2,
    title: "Free Delivery",
    description: "Enjoy free home delivery on orders above ₹499.",
    discount: "FREE",
    coupon: "FREESHIP",
    validTill: "31 Dec 2026",
    background: "from-blue-500 to-cyan-600",
  },
  {
    id: 3,
    title: "Buy 2 Get 1",
    description: "Applicable on selected grocery products.",
    discount: "B2G1",
    coupon: "BUY2GET1",
    validTill: "15 Jan 2027",
    background: "from-orange-500 to-red-500",
  },
];

const ShopOffers = () => {
  const handleClaimOffer = (offer: Offer) => {
    console.log("Offer Claimed:", offer);
  };

  return (
    <section className="animate__animated animate__fadeInUp py-16">
      {/* Header */}

      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold text-gray-900">
          Shop Offers
        </h2>

        <p className="mt-2 text-gray-500">
          Save more with exclusive deals and coupons.
        </p>
      </div>

      {/* Offers */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className={`rounded-3xl bg-gradient-to-r ${offer.background} p-6 text-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl`}
          >
            <div className="mb-6 flex items-center justify-between">
              <BadgePercent size={40} />

              <span className="rounded-full bg-white/20 px-4 py-1 text-sm font-semibold">
                {offer.discount}
              </span>
            </div>

            <h3 className="text-2xl font-bold">
              {offer.title}
            </h3>

            <p className="mt-3 text-sm text-white/90">
              {offer.description}
            </p>

            <div className="mt-6 rounded-2xl bg-white/20 p-4">
              <div className="mb-3 flex items-center gap-2">
                <TicketPercent size={18} />
                <span className="text-sm">
                  Coupon Code
                </span>
              </div>

              <p className="text-xl font-bold tracking-widest">
                {offer.coupon}
              </p>
            </div>

            <div className="mt-5 flex items-center gap-2 text-sm">
              <Clock3 size={16} />
              Valid Till: {offer.validTill}
            </div>

            <button
              type="button"
              onClick={() => handleClaimOffer(offer)}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 font-semibold text-gray-900 transition hover:scale-[1.02]"
            >
              Claim Offer
              <ArrowRight size={18} />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ShopOffers;