
// components/home/PopularProducts.tsx

import "animate.css";
import {
  Heart,
  ShoppingCart,
  Star,
  Tag,
} from "lucide-react";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  rating: number;
  discount: number;
}

const products: Product[] = [
  {
    id: 1,
    name: "Fresh Tomatoes",
    category: "Vegetables",
    price: 40,
    originalPrice: 60,
    rating: 4.8,
    discount: 33,
  },
  {
    id: 2,
    name: "Organic Milk",
    category: "Dairy",
    price: 55,
    originalPrice: 70,
    rating: 4.9,
    discount: 21,
  },
  {
    id: 3,
    name: "Basmati Rice",
    category: "Groceries",
    price: 699,
    originalPrice: 850,
    rating: 4.7,
    discount: 18,
  },
  {
    id: 4,
    name: "Fresh Apples",
    category: "Fruits",
    price: 120,
    originalPrice: 150,
    rating: 4.8,
    discount: 20,
  },
  {
    id: 5,
    name: "Cooking Oil",
    category: "Essentials",
    price: 180,
    originalPrice: 220,
    rating: 4.6,
    discount: 18,
  },
  {
    id: 6,
    name: "Whole Wheat Flour",
    category: "Groceries",
    price: 320,
    originalPrice: 370,
    rating: 4.9,
    discount: 14,
  },
];

const PopularProducts = () => {
  const handleAddToCart = (product: Product) => {
    console.log("Add To Cart:", product);
  };

  const handleWishlist = (product: Product) => {
    console.log("Wishlist:", product);
  };

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Heading */}

        <div className="animate__animated animate__fadeInUp mb-14 text-center">
          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            Popular Products
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-gray-900 md:text-5xl">
            Best Selling Products
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Discover the most loved products from trusted local stores near
            you.
          </p>
        </div>

        {/* Product Grid */}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="animate__animated animate__fadeInUp overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Product Image */}

              <div className="relative flex h-60 items-center justify-center bg-gradient-to-br from-green-100 to-emerald-200">
                <Tag
                  size={70}
                  className="text-green-600"
                />

                <span className="absolute left-4 top-4 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
                  {product.discount}% OFF
                </span>

                <button
                  onClick={() => handleWishlist(product)}
                  className="absolute right-4 top-4 rounded-full bg-white p-3 shadow transition hover:bg-red-500 hover:text-white"
                >
                  <Heart size={18} />
                </button>
              </div>

              {/* Content */}

              <div className="space-y-4 p-6">
                <div>
                  <p className="text-sm text-green-600">
                    {product.category}
                  </p>

                  <h3 className="mt-1 text-xl font-bold text-gray-900">
                    {product.name}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <Star
                    size={18}
                    fill="currentColor"
                    className="text-yellow-400"
                  />

                  <span className="font-semibold text-gray-700">
                    {product.rating}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold text-green-600">
                    ₹{product.price}
                  </span>

                  <span className="text-gray-400 line-through">
                    ₹{product.originalPrice}
                  </span>
                </div>

                <button
                  onClick={() => handleAddToCart(product)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700"
                >
                  <ShoppingCart size={18} />

                  Add To Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularProducts;

