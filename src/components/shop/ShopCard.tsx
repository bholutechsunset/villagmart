// components/shop/ShopCard.tsx

import "animate.css";
import {
  ArrowRight,
  Clock3,
  MapPin,
  Star,
  Store,
  Truck,
} from "lucide-react";

export interface Shop {
  id: number;
  name: string;
  owner: string;
  image: string;
  address: string;
  category: string;
  rating: number;
  totalReviews: number;
  isOpen: boolean;
  deliveryTime: string;
}

interface ShopCardProps {
  shop: Shop;
}

const ShopCard = ({ shop }: ShopCardProps) => {
  const handleViewShop = () => {
    console.log("View Shop:", shop);
  };

  return (
    <div className="animate__animated animate__fadeInUp group overflow-hidden rounded-3xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      {/* Shop Image */}

      <div className="relative h-56 overflow-hidden">
        <img
          src={shop.image}
          alt={shop.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />

        <span
          className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold text-white ${
            shop.isOpen ? "bg-green-600" : "bg-red-500"
          }`}
        >
          {shop.isOpen ? "Open" : "Closed"}
        </span>
      </div>

      {/* Content */}

      <div className="space-y-5 p-6">
        {/* Shop Info */}

        <div>
          <p className="text-sm font-semibold text-green-600">
            {shop.category}
          </p>

          <h2 className="mt-1 text-2xl font-bold text-gray-900">
            {shop.name}
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Owner: {shop.owner}
          </p>
        </div>

        {/* Address */}

        <div className="flex items-start gap-2 text-gray-600">
          <MapPin
            size={18}
            className="mt-1 text-green-600"
          />

          <span>{shop.address}</span>
        </div>

        {/* Rating */}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Star
              size={18}
              className="fill-yellow-400 text-yellow-400"
            />

            <span className="font-semibold">
              {shop.rating}
            </span>

            <span className="text-sm text-gray-500">
              ({shop.totalReviews} Reviews)
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Clock3 size={16} />

            {shop.deliveryTime}
          </div>
        </div>

        {/* Features */}

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-full bg-green-50 px-3 py-2 text-sm font-medium text-green-700">
            <Truck size={16} />
            Delivery
          </div>

          <div className="flex items-center gap-2 rounded-full bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700">
            <Store size={16} />
            Trusted
          </div>
        </div>

        {/* Button */}

        <button
          type="button"
          onClick={handleViewShop}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700"
        >
          Visit Shop

          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default ShopCard;