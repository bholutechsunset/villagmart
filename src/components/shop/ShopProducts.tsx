// components/shop/ShopProducts.tsx

import "animate.css";
import ProductCard, { type Product } from "./ProductCard";

const products: Product[] = [
  {
    id: 1,
    name: "Fresh Apples",
    shop: "Village Fresh Mart",
    category: "Fruits",
    price: 120,
    originalPrice: 150,
    rating: 4.8,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600",
    inStock: true,
    discount: 20,
  },
  {
    id: 2,
    name: "Organic Milk",
    shop: "Village Fresh Mart",
    category: "Dairy",
    price: 65,
    originalPrice: 80,
    rating: 4.7,
    reviews: 86,
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600",
    inStock: true,
    discount: 15,
  },
  {
    id: 3,
    name: "Whole Wheat Bread",
    shop: "Village Fresh Mart",
    category: "Bakery",
    price: 45,
    rating: 4.6,
    reviews: 52,
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600",
    inStock: true,
  },
  {
    id: 4,
    name: "Fresh Tomatoes",
    shop: "Village Fresh Mart",
    category: "Vegetables",
    price: 35,
    originalPrice: 45,
    rating: 4.5,
    reviews: 98,
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=600",
    inStock: true,
    discount: 22,
  },
  {
    id: 5,
    name: "Orange Juice",
    shop: "Village Fresh Mart",
    category: "Beverages",
    price: 110,
    rating: 4.4,
    reviews: 63,
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=600",
    inStock: false,
  },
  {
    id: 6,
    name: "Basmati Rice",
    shop: "Village Fresh Mart",
    category: "Groceries",
    price: 899,
    originalPrice: 999,
    rating: 4.9,
    reviews: 210,
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600",
    inStock: true,
    discount: 10,
  },
];

const ShopProducts = () => {
  const handleViewAll = () => {
    console.log("View All Products");
  };

  return (
    <section className="animate__animated animate__fadeInUp py-16">
      {/* Header */}

      <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            Shop Products
          </h2>

          <p className="mt-2 text-gray-500">
            Explore the latest products available in this shop.
          </p>
        </div>

        <button
          onClick={handleViewAll}
          className="rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
        >
          View All
        </button>
      </div>

      {/* Products */}

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
};

export default ShopProducts;