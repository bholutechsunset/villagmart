// components/shop/ShopHeader.tsx

import "animate.css";
import {
  BadgeCheck,
  Clock3,
  Heart,
  MapPin,
  Phone,
  Share2,
  Star,
} from "lucide-react";

interface ShopHeaderProps {
  shop?: {
    name: string;
    owner: string;
    logo: string;
    cover: string;
    category: string;
    rating: number;
    totalReviews: number;
    address: string;
    phone: string;
    openingHours: string;
    isOpen: boolean;
  };
}

const defaultShop = {
  name: "Village Fresh Mart",
  owner: "Ramesh Sharma",
  logo:
    "https://images.unsplash.com/photo-1542838132-92c53300491e?w=200",
  cover:
    "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1400",
  category: "Groceries",
  rating: 4.8,
  totalReviews: 256,
  address: "Main Market, Jaipur, Rajasthan",
  phone: "+91 9876543210",
  openingHours: "08:00 AM - 09:00 PM",
  isOpen: true,
};

const ShopHeader = ({
  shop = defaultShop,
}: ShopHeaderProps) => {
  const handleWishlist = () => {
    console.log("Wishlist Shop", shop);
  };

  const handleShare = () => {
    console.log("Share Shop", shop);
  };

  const handleCall = () => {
    console.log("Call Shop", shop.phone);
  };

  return (
    <section className="animate__animated animate__fadeIn overflow-hidden rounded-3xl bg-white shadow-sm">
      {/* Cover */}

      <div className="relative h-72 w-full">
        <img
          src={shop.cover}
          alt={shop.name}
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}

      <div className="relative px-6 pb-8">
        <div className="-mt-16 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          {/* Left */}

          <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
            <img
              src={shop.logo}
              alt={shop.name}
              className="h-32 w-32 rounded-3xl border-4 border-white object-cover shadow-lg"
            />

            <div>
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-green-100 px-4 py-1 text-sm font-semibold text-green-700">
                  {shop.category}
                </span>

                <span
                  className={`rounded-full px-4 py-1 text-sm font-semibold text-white ${
                    shop.isOpen
                      ? "bg-green-600"
                      : "bg-red-500"
                  }`}
                >
                  {shop.isOpen ? "Open Now" : "Closed"}
                </span>
              </div>

              <h1 className="text-4xl font-bold text-gray-900">
                {shop.name}
              </h1>

              <p className="mt-2 text-gray-600">
                Owner:{" "}
                <span className="font-semibold">
                  {shop.owner}
                </span>
              </p>

              <div className="mt-5 flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <Star
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />

                  <span className="font-semibold">
                    {shop.rating}
                  </span>

                  <span className="text-gray-500">
                    ({shop.totalReviews} Reviews)
                  </span>
                </div>

                <div className="flex items-center gap-2 text-gray-600">
                  <MapPin size={18} />
                  {shop.address}
                </div>

                <div className="flex items-center gap-2 text-gray-600">
                  <Clock3 size={18} />
                  {shop.openingHours}
                </div>
              </div>
            </div>
          </div>

          {/* Right */}

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleCall}
              className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 font-semibold text-white transition hover:bg-green-700"
            >
              <Phone size={18} />
              Call
            </button>

            <button
              type="button"
              onClick={handleWishlist}
              className="rounded-xl border border-gray-300 p-3 transition hover:bg-red-50"
            >
              <Heart size={20} />
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="rounded-xl border border-gray-300 p-3 transition hover:bg-gray-100"
            >
              <Share2 size={20} />
            </button>
          </div>
        </div>

        {/* Bottom Stats */}

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl bg-green-50 p-5">
            <BadgeCheck className="mb-2 text-green-600" />
            <h3 className="font-bold text-gray-900">
              Trusted Seller
            </h3>
            <p className="mt-1 text-sm text-gray-600">
              Verified local business with quality products.
            </p>
          </div>

          <div className="rounded-2xl bg-blue-50 p-5">
            <Phone className="mb-2 text-blue-600" />
            <h3 className="font-bold text-gray-900">
              Contact
            </h3>
            <p className="mt-1 text-sm text-gray-600">
              {shop.phone}
            </p>
          </div>

          <div className="rounded-2xl bg-orange-50 p-5">
            <Clock3 className="mb-2 text-orange-600" />
            <h3 className="font-bold text-gray-900">
              Working Hours
            </h3>
            <p className="mt-1 text-sm text-gray-600">
              {shop.openingHours}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShopHeader;