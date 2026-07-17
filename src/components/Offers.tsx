// components/Offers.tsx

import "animate.css";
import {
  ArrowRight,
  Clock,
  Gift,
  Percent,
  ShoppingBag,
  Tag,
} from "lucide-react";

interface Offer {
  id: number;
  title: string;
  description: string;
  discount: string;
  category: string;
  expiry: string;
  icon: React.ReactNode;
}

const offers: Offer[] = [
  {
    id: 1,
    title: "Fresh Grocery Sale",
    description:
      "Get amazing discounts on daily grocery essentials from nearby stores.",
    discount: "30% OFF",
    category: "Groceries",
    expiry: "Valid till Sunday",
    icon: <ShoppingBag size={32} />,
  },
  {
    id: 2,
    title: "Vegetable & Fruits Deal",
    description:
      "Fresh farm products at special prices directly from local sellers.",
    discount: "25% OFF",
    category: "Fresh Products",
    expiry: "Limited Time",
    icon: <Gift size={32} />,
  },
  {
    id: 3,
    title: "First Order Discount",
    description:
      "New customers get an exclusive discount on their first VillageMart order.",
    discount: "40% OFF",
    category: "New Users",
    expiry: "Use Today",
    icon: <Percent size={32} />,
  },
  {
    id: 4,
    title: "Local Shop Special",
    description:
      "Support local shopkeepers and enjoy special weekly offers.",
    discount: "20% OFF",
    category: "Local Stores",
    expiry: "This Week",
    icon: <Tag size={32} />,
  },
];

const Offers = () => {
  const handleOfferClick = (offer: Offer) => {
    console.log("Selected Offer:", offer);
  };

  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Header */}

        <div className="animate__animated animate__fadeInUp mb-14 text-center">
          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            Exclusive Deals
          </span>

          <h1 className="mt-5 text-3xl font-extrabold text-gray-900 md:text-5xl">
            Latest Offers & Discounts
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Save more on your everyday shopping with special VillageMart
            offers from trusted local shops.
          </p>
        </div>

        {/* Offers Grid */}

        <div className="grid gap-8 md:grid-cols-2">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="animate__animated animate__fadeInUp group overflow-hidden rounded-3xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="flex flex-col gap-6 p-8 sm:flex-row">
                {/* Icon */}

                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-green-600 transition group-hover:bg-green-600 group-hover:text-white">
                  {offer.icon}
                </div>

                {/* Content */}

                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-2xl font-bold text-gray-900">
                      {offer.title}
                    </h2>

                    <span className="rounded-full bg-red-100 px-4 py-1 text-sm font-bold text-red-600">
                      {offer.discount}
                    </span>
                  </div>

                  <p className="mt-3 text-gray-600">
                    {offer.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-4 text-sm text-gray-500">
                    <span className="rounded-lg bg-green-50 px-3 py-2 text-green-700">
                      {offer.category}
                    </span>

                    <span className="flex items-center gap-1">
                      <Clock size={16} />
                      {offer.expiry}
                    </span>
                  </div>

                  <button
                    onClick={() => handleOfferClick(offer)}
                    className="mt-6 flex items-center gap-2 font-semibold text-green-600 transition hover:text-green-700"
                  >
                    Grab Offer

                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}

        <div className="animate__animated animate__fadeInUp mt-14 rounded-3xl bg-gradient-to-r from-green-600 to-emerald-600 p-8 text-center text-white md:p-12">
          <h2 className="text-3xl font-extrabold">
            Never Miss A Deal
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-green-50">
            Stay connected with VillageMart and get notifications about new
            discounts and seasonal offers.
          </p>

          <button
            onClick={() => console.log("View all offers")}
            className="mt-6 rounded-xl bg-white px-8 py-3 font-semibold text-green-700 transition hover:bg-green-50"
          >
            View All Offers
          </button>
        </div>
      </div>
    </section>
  );
};

export default Offers;