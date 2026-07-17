// components/Categories.tsx

import "animate.css";
import {
  Apple,
  Beef,
  Cake,
  Carrot,
  Coffee,
  Milk,
  Package,
  ShoppingBasket,
} from "lucide-react";

interface Category {
  id: number;
  name: string;
  description: string;
  products: string;
  icon: React.ReactNode;
}

const categories: Category[] = [
  {
    id: 1,
    name: "Grocery",
    description: "Daily household essentials",
    products: "500+ Products",
    icon: <ShoppingBasket size={36} />,
  },
  {
    id: 2,
    name: "Vegetables",
    description: "Fresh farm vegetables",
    products: "200+ Products",
    icon: <Carrot size={36} />,
  },
  {
    id: 3,
    name: "Fruits",
    description: "Fresh seasonal fruits",
    products: "150+ Products",
    icon: <Apple size={36} />,
  },
  {
    id: 4,
    name: "Dairy",
    description: "Milk and dairy products",
    products: "100+ Products",
    icon: <Milk size={36} />,
  },
  {
    id: 5,
    name: "Bakery",
    description: "Fresh bakery items",
    products: "80+ Products",
    icon: <Cake size={36} />,
  },
  {
    id: 6,
    name: "Beverages",
    description: "Tea, coffee and drinks",
    products: "120+ Products",
    icon: <Coffee size={36} />,
  },
  {
    id: 7,
    name: "Meat",
    description: "Fresh quality meat",
    products: "60+ Products",
    icon: <Beef size={36} />,
  },
  {
    id: 8,
    name: "Other Essentials",
    description: "All household needs",
    products: "300+ Products",
    icon: <Package size={36} />,
  },
];

const Categories = () => {
  const handleCategoryClick = (category: Category) => {
    console.log("Selected Category:", category);
  };

  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Header */}

        <div className="animate__animated animate__fadeInUp mb-14 text-center">
          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            Categories
          </span>

          <h1 className="mt-5 text-3xl font-extrabold text-gray-900 md:text-5xl">
            Explore Product Categories
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Find everything you need from trusted local shops near you.
          </p>
        </div>

        {/* Category Grid */}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryClick(category)}
              className="animate__animated animate__fadeInUp group rounded-3xl bg-white p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Icon */}

              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-green-100 text-green-600 transition group-hover:bg-green-600 group-hover:text-white">
                {category.icon}
              </div>

              {/* Content */}

              <h2 className="mt-6 text-xl font-bold text-gray-900 group-hover:text-green-600">
                {category.name}
              </h2>

              <p className="mt-2 text-sm text-gray-600">
                {category.description}
              </p>

              <span className="mt-4 inline-block rounded-lg bg-green-50 px-3 py-2 text-sm font-semibold text-green-600">
                {category.products}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;