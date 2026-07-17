// components/shop/ProductCard.tsx

import "animate.css";
import {
  Heart,
  ShoppingCart,
  Star,
  Store,
  Tag,
} from "lucide-react";
import { useState } from "react";

export interface Product {
  id: number;
  name: string;
  shop: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  inStock: boolean;
  discount?: number;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const [wishlist, setWishlist] = useState(false);

  const handleWishlist = () => {
    setWishlist((prev) => !prev);

    console.log("Wishlist Product:", product);
  };

  const handleAddToCart = () => {
    console.log("Add To Cart:", product);
  };

  return (
    <div className="animate__animated animate__fadeInUp group overflow-hidden rounded-3xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      {/* Image Section */}

      <div className="relative h-60 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />

        {/* Discount */}

        {product.discount && (
          <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-green-600 px-3 py-1 text-sm font-semibold text-white">
            <Tag size={14} />
            {product.discount}% OFF
          </div>
        )}

        {/* Wishlist */}

        <button
          type="button"
          onClick={handleWishlist}
          className="absolute right-4 top-4 rounded-full bg-white p-3 shadow transition hover:scale-110"
        >
          <Heart
            size={20}
            className={
              wishlist
                ? "fill-red-500 text-red-500"
                : "text-gray-600"
            }
          />
        </button>

        {/* Stock */}

        {!product.inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <span className="rounded-full bg-red-500 px-5 py-2 font-semibold text-white">
              Out Of Stock
            </span>
          </div>
        )}
      </div>

      {/* Content */}

      <div className="p-6">
        {/* Category */}

        <p className="text-sm font-semibold text-green-600">
          {product.category}
        </p>

        {/* Name */}

        <h3 className="mt-2 line-clamp-1 text-xl font-bold text-gray-900">
          {product.name}
        </h3>

        {/* Shop */}

        <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
          <Store size={16} />

          {product.shop}
        </div>

        {/* Rating */}

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Star
              size={18}
              className="fill-yellow-400 text-yellow-400"
            />

            <span className="font-semibold">
              {product.rating}
            </span>

            <span className="text-sm text-gray-500">
              ({product.reviews})
            </span>
          </div>
        </div>

        {/* Price */}

        <div className="mt-5 flex items-center gap-3">
          <span className="text-2xl font-bold text-green-600">
            ₹{product.price}
          </span>

          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">
              ₹{product.originalPrice}
            </span>
          )}
        </div>

        {/* Button */}

        <button
          type="button"
          disabled={!product.inStock}
          onClick={handleAddToCart}
          className={`mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-3 font-semibold transition ${
            product.inStock
              ? "bg-green-600 text-white hover:bg-green-700"
              : "cursor-not-allowed bg-gray-200 text-gray-500"
          }`}
        >
          <ShoppingCart size={18} />

          {product.inStock
            ? "Add To Cart"
            : "Unavailable"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;