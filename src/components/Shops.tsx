// components/Shops.tsx

import "animate.css";
import {
  Clock3,
  MapPin,
  Search,
  Star,
  Store,
} from "lucide-react";
import { useState } from "react";

interface Shop {
  id: number;
  name: string;
  category: string;
  location: string;
  rating: number;
  deliveryTime: string;
  status: "Open" | "Closed";
}

const shopsData: Shop[] = [
  {
    id: 1,
    name: "Sharma General Store",
    category: "Grocery",
    location: "Jaipur Village",
    rating: 4.8,
    deliveryTime: "20-30 min",
    status: "Open",
  },
  {
    id: 2,
    name: "Fresh Farm Vegetables",
    category: "Vegetables & Fruits",
    location: "Ajmer",
    rating: 4.7,
    deliveryTime: "25-35 min",
    status: "Open",
  },
  {
    id: 3,
    name: "Mother Dairy Point",
    category: "Dairy Products",
    location: "Kota",
    rating: 4.9,
    deliveryTime: "15-20 min",
    status: "Open",
  },
  {
    id: 4,
    name: "Village Mart Store",
    category: "Daily Essentials",
    location: "Udaipur",
    rating: 4.6,
    deliveryTime: "30-40 min",
    status: "Closed",
  },
  {
    id: 5,
    name: "Royal Bakery",
    category: "Bakery",
    location: "Jodhpur",
    rating: 4.5,
    deliveryTime: "20-25 min",
    status: "Open",
  },
  {
    id: 6,
    name: "Organic Food Hub",
    category: "Organic Products",
    location: "Bikaner",
    rating: 4.8,
    deliveryTime: "25-30 min",
    status: "Open",
  },
];

const Shops = () => {
  const [search, setSearch] = useState("");

  const filteredShops = shopsData.filter((shop) =>
    shop.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleShopClick = (shop: Shop) => {
    console.log("Selected Shop:", shop);
  };

  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Header */}

        <div className="animate__animated animate__fadeInUp text-center">
          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            Local Stores
          </span>

          <h1 className="mt-5 text-3xl font-extrabold text-gray-900 md:text-5xl">
            Find Nearby Shops
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Discover trusted local stores around you and shop your daily needs
            easily.
          </p>
        </div>

        {/* Search */}

        <div className="animate__animated animate__fadeInUp mx-auto mt-10 max-w-xl">
          <div className="flex items-center gap-3 rounded-2xl bg-white px-5 shadow-lg">
            <Search
              size={22}
              className="text-green-600"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search shops..."
              className="h-14 w-full outline-none"
            />
          </div>
        </div>

        {/* Shops */}

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredShops.map((shop) => (
            <div
              key={shop.id}
              className="animate__animated animate__fadeInUp rounded-3xl bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Shop Icon */}

              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-green-100 text-green-600">
                <Store size={40} />
              </div>

              <div className="mt-6 flex items-center justify-between">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    shop.status === "Open"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {shop.status}
                </span>

                <div className="flex items-center gap-1">
                  <Star
                    size={17}
                    fill="currentColor"
                    className="text-yellow-400"
                  />

                  <span className="text-sm font-semibold">
                    {shop.rating}
                  </span>
                </div>
              </div>

              <h2 className="mt-5 text-xl font-bold text-gray-900">
                {shop.name}
              </h2>

              <p className="mt-2 text-green-600">
                {shop.category}
              </p>

              <div className="mt-5 space-y-3 text-gray-600">
                <div className="flex items-center gap-2">
                  <MapPin
                    size={18}
                    className="text-green-600"
                  />

                  <span className="text-sm">
                    {shop.location}
                  </span>
                </div>

                <div className="flex items-center gap-2">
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
                onClick={() => handleShopClick(shop)}
                className="mt-6 w-full rounded-xl bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700"
              >
                Visit Shop
              </button>
            </div>
          ))}
        </div>

        {/* Empty State */}

        {filteredShops.length === 0 && (
          <div className="mt-10 rounded-2xl bg-white p-10 text-center text-gray-500 shadow">
            No shops found.
          </div>
        )}
      </div>
    </section>
  );
};

export default Shops;