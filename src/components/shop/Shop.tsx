// components/shop/Shop.tsx

import { useState } from "react";
import "animate.css";
import {
  Search,
  SlidersHorizontal,
  Store,
} from "lucide-react";
import ShopCard, {type Shop } from "./ShopCard";
import ShopSidebar from "./ShopSidebar";

const shops: Shop[] = [
  {
    id: 1,
    name: "Village Fresh Mart",
    owner: "Ramesh Sharma",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800",
    address: "Main Market, Jaipur, Rajasthan",
    category: "Groceries",
    rating: 4.8,
    totalReviews: 256,
    isOpen: true,
    deliveryTime: "30-45 min",
  },
  {
    id: 2,
    name: "Green Organic Store",
    owner: "Amit Kumar",
    image:
      "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800",
    address: "Civil Lines, Jaipur",
    category: "Organic",
    rating: 4.6,
    totalReviews: 180,
    isOpen: true,
    deliveryTime: "40-50 min",
  },
  {
    id: 3,
    name: "Daily Needs Shop",
    owner: "Suresh Yadav",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800",
    address: "Vaishali Nagar, Jaipur",
    category: "General Store",
    rating: 4.5,
    totalReviews: 120,
    isOpen: false,
    deliveryTime: "45-60 min",
  },
  {
    id: 4,
    name: "Fresh Vegetable Hub",
    owner: "Rajesh Meena",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800",
    address: "Market Road, Jaipur",
    category: "Vegetables",
    rating: 4.7,
    totalReviews: 210,
    isOpen: true,
    deliveryTime: "20-30 min",
  },
];

const Shop = () => {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("rating");
  const [showFilter, setShowFilter] = useState(false);

  const filteredShops = shops
    .filter((shop) =>
      shop.name
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sort === "rating") {
        return b.rating - a.rating;
      }

      if (sort === "reviews") {
        return b.totalReviews - a.totalReviews;
      }

      return a.name.localeCompare(b.name);
    });

  const handleSort = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setSort(e.target.value);

    console.log("Sort:", e.target.value);
  };

  return (
    <section className="animate__animated animate__fadeInUp min-h-screen bg-gray-50 px-4 py-10 md:px-8">
      {/* Header */}

      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900">
          Explore Shops
        </h1>

        <p className="mt-2 text-gray-500">
          Find trusted local shops near you.
        </p>
      </div>

      {/* Search + Sort */}

      <div className="mb-8 flex flex-col gap-4 rounded-3xl bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">
        {/* Search */}

        <div className="flex w-full items-center rounded-xl border border-gray-300 px-4 md:max-w-md">
          <Search
            size={20}
            className="text-gray-400"
          />

          <input
            type="text"
            placeholder="Search shops..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="h-12 w-full px-3 outline-none"
          />
        </div>

        <div className="flex gap-3">
          {/* Sort */}

          <select
            value={sort}
            onChange={handleSort}
            className="rounded-xl border border-gray-300 px-4 outline-none"
          >
            <option value="rating">
              Top Rated
            </option>

            <option value="reviews">
              Most Reviewed
            </option>

            <option value="name">
              Name
            </option>
          </select>

          {/* Mobile Filter */}

          <button
            type="button"
            onClick={() =>
              setShowFilter(!showFilter)
            }
            className="flex items-center gap-2 rounded-xl bg-green-600 px-4 text-white lg:hidden"
          >
            <SlidersHorizontal size={18} />
            Filter
          </button>
        </div>
      </div>

      {/* Content */}

      <div className="grid gap-8 lg:grid-cols-4">
        {/* Sidebar */}

        <div
          className={`lg:block ${
            showFilter ? "block" : "hidden"
          }`}
        >
          <ShopSidebar />
        </div>

        {/* Shops */}

        <div className="lg:col-span-3">
          {filteredShops.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredShops.map((shop) => (
                <ShopCard
                  key={shop.id}
                  shop={shop}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-3xl bg-white p-10 text-center">
              <Store
                size={50}
                className="text-gray-400"
              />

              <h2 className="mt-4 text-2xl font-bold">
                No Shops Found
              </h2>

              <p className="mt-2 text-gray-500">
                Try searching another shop.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Shop;