
// components/home/FeaturedShops.tsx

import "animate.css";
import {
  ArrowRight,
  Clock3,
  MapPin,
  Star,
  Store,
} from "lucide-react";

interface Shop {
  id: number;
  name: string;
  owner: string;
  location: string;
  rating: number;
  deliveryTime: string;
  status: "Open" | "Closed";
}

const shops: Shop[] = [
  {
    id: 1,
    name: "Sharma Grocery Store",
    owner: "Raj Sharma",
    location: "Jaipur",
    rating: 4.8,
    deliveryTime: "20-30 min",
    status: "Open",
  },
  {
    id: 2,
    name: "Fresh Vegetable Point",
    owner: "Suresh Kumar",
    location: "Ajmer",
    rating: 4.7,
    deliveryTime: "25-35 min",
    status: "Open",
  },
  {
    id: 3,
    name: "Village Dairy",
    owner: "Ramesh Yadav",
    location: "Kota",
    rating: 4.9,
    deliveryTime: "15-20 min",
    status: "Open",
  },
  {
    id: 4,
    name: "Daily Needs Mart",
    owner: "Vikas Gupta",
    location: "Udaipur",
    rating: 4.6,
    deliveryTime: "30-40 min",
    status: "Closed",
  },
];

const FeaturedShops = () => {
  const handleVisitShop = (shop: Shop) => {
    console.log(shop);
  };

  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Heading */}

        <div className="animate__animated animate__fadeInUp mb-14 text-center">
          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            Featured Shops
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-gray-900 md:text-5xl">
            Trusted Local Stores
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Shop from verified local businesses and support nearby shopkeepers.
          </p>
        </div>

        {/* Cards */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {shops.map((shop) => (
            <div
              key={shop.id}
              className="animate__animated animate__fadeInUp overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Banner */}

              <div className="flex h-40 items-center justify-center bg-gradient-to-br from-green-500 to-emerald-600">
                <Store
                  size={60}
                  className="text-white"
                />
              </div>

              {/* Content */}

              <div className="space-y-5 p-6">
                <div className="flex items-center justify-between">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      shop.status === "Open"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {shop.status}
                  </span>

                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star
                      size={16}
                      fill="currentColor"
                    />

                    <span className="text-sm font-semibold text-gray-700">
                      {shop.rating}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {shop.name}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Owner: {shop.owner}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin
                      size={18}
                      className="text-green-600"
                    />

                    <span className="text-sm">{shop.location}</span>
                  </div>

                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock3
                      size={18}
                      className="text-green-600"
                    />

                    <span className="text-sm">
                      {shop.deliveryTime}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleVisitShop(shop)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700"
                >
                  Visit Shop

                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedShops;
