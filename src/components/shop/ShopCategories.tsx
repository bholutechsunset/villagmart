// components/shop/ShopCategories.tsx

import { useState } from "react";
import "animate.css";
import {
  Apple,
  Beef,
  Coffee,
  Cookie,
  Milk,
  ShoppingBasket,
  Sparkles,
} from "lucide-react";

interface Category {
  id: number;
  name: string;
  icon: React.ReactNode;
  totalProducts: number;
}

const categories: Category[] = [
  {
    id: 1,
    name: "Groceries",
    icon: <ShoppingBasket size={24} />,
    totalProducts: 120,
  },
  {
    id: 2,
    name: "Vegetables",
    icon: <Apple size={24} />,
    totalProducts: 54,
  },
  {
    id: 3,
    name: "Fruits",
    icon: <Apple size={24} />,
    totalProducts: 48,
  },
  {
    id: 4,
    name: "Dairy",
    icon: <Milk size={24} />,
    totalProducts: 36,
  },
  {
    id: 5,
    name: "Bakery",
    icon: <Cookie size={24} />,
    totalProducts: 25,
  },
  {
    id: 6,
    name: "Beverages",
    icon: <Coffee size={24} />,
    totalProducts: 41,
  },
  {
    id: 7,
    name: "Meat",
    icon: <Beef size={24} />,
    totalProducts: 18,
  },
  {
    id: 8,
    name: "Organic",
    icon: <Sparkles size={24} />,
    totalProducts: 29,
  },
];

const ShopCategories = () => {
  const [selectedCategory, setSelectedCategory] =
    useState("Groceries");

  const handleCategory = (category: Category) => {
    setSelectedCategory(category.name);
    console.log(category);
  };

  return (
    <section className="animate__animated animate__fadeInUp rounded-3xl bg-white p-8 shadow-sm">
      {/* Header */}

      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">
          Shop Categories
        </h2>

        <p className="mt-2 text-gray-500">
          Browse products by category.
        </p>
      </div>

      {/* Categories */}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => handleCategory(category)}
            className={`rounded-2xl border p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
              selectedCategory === category.name
                ? "border-green-600 bg-green-50"
                : "border-gray-200 bg-white"
            }`}
          >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-600">
              {category.icon}
            </div>

            <h3 className="text-lg font-bold text-gray-900">
              {category.name}
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              {category.totalProducts} Products
            </p>
          </button>
        ))}
      </div>
    </section>
  );
};

export default ShopCategories;