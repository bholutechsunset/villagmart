// components/shop/ShopSidebar.tsx

import { useState } from "react";
import "animate.css";
import {
  Filter,
  IndianRupee,
  RotateCcw,
  Search,
  Star,
  Store,
} from "lucide-react";

const categories = [
  "All",
  "Groceries",
  "Vegetables",
  "Fruits",
  "Dairy",
  "Bakery",
  "Beverages",
  "Snacks",
];

const ShopSidebar = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [rating, setRating] = useState(0);
  const [price, setPrice] = useState(5000);
  const [onlyOpen, setOnlyOpen] = useState(false);

  const handleApply = () => {
    console.log({
      search,
      category,
      rating,
      price,
      onlyOpen,
    });
  };

  const handleReset = () => {
    setSearch("");
    setCategory("All");
    setRating(0);
    setPrice(5000);
    setOnlyOpen(false);

    console.log("Filters Reset");
  };

  return (
    <aside className="animate__animated animate__fadeInLeft rounded-3xl bg-white p-6 shadow-sm lg:sticky lg:top-24">
      {/* Header */}

      <div className="mb-8 flex items-center gap-3">
        <Filter className="text-green-600" />
        <h2 className="text-2xl font-bold text-gray-900">
          Filters
        </h2>
      </div>

      {/* Search */}

      <div className="mb-8">
        <label className="mb-2 block font-semibold">
          Search
        </label>

        <div className="flex items-center rounded-xl border border-gray-300 px-3">
          <Search
            size={18}
            className="text-gray-400"
          />

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="h-12 w-full px-3 outline-none"
          />
        </div>
      </div>

      {/* Categories */}

      <div className="mb-8">
        <h3 className="mb-4 flex items-center gap-2 font-semibold">
          <Store size={18} />
          Categories
        </h3>

        <div className="space-y-2">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`w-full rounded-xl px-4 py-3 text-left transition ${
                category === item
                  ? "bg-green-600 text-white"
                  : "bg-gray-100 hover:bg-green-50"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Rating */}

      <div className="mb-8">
        <h3 className="mb-4 flex items-center gap-2 font-semibold">
          <Star size={18} />
          Rating
        </h3>

        {[5, 4, 3].map((item) => (
          <button
            key={item}
            onClick={() => setRating(item)}
            className={`mb-2 flex w-full items-center gap-2 rounded-xl px-4 py-3 transition ${
              rating === item
                ? "bg-green-600 text-white"
                : "bg-gray-100 hover:bg-green-50"
            }`}
          >
            <Star
              size={16}
              className="fill-yellow-400 text-yellow-400"
            />
            {item} Stars & Above
          </button>
        ))}
      </div>

      {/* Price */}

      <div className="mb-8">
        <h3 className="mb-4 flex items-center gap-2 font-semibold">
          <IndianRupee size={18} />
          Maximum Price
        </h3>

        <input
          type="range"
          min={100}
          max={5000}
          step={100}
          value={price}
          onChange={(e) =>
            setPrice(Number(e.target.value))
          }
          className="w-full accent-green-600"
        />

        <p className="mt-2 text-center font-semibold text-green-600">
          ₹ {price}
        </p>
      </div>

      {/* Open Shops */}

      <label className="mb-8 flex items-center gap-3">
        <input
          type="checkbox"
          checked={onlyOpen}
          onChange={(e) =>
            setOnlyOpen(e.target.checked)
          }
          className="h-4 w-4 accent-green-600"
        />

        <span className="font-medium">
          Show Open Shops Only
        </span>
      </label>

      {/* Buttons */}

      <div className="space-y-3">
        <button
          onClick={handleApply}
          className="w-full rounded-xl bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700"
        >
          Apply Filters
        </button>

        <button
          onClick={handleReset}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-300 py-3 font-semibold transition hover:bg-gray-100"
        >
          <RotateCcw size={18} />
          Reset Filters
        </button>
      </div>
    </aside>
  );
};

export default ShopSidebar;