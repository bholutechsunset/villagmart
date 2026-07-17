// components/shop/ShopDetails.tsx

import "animate.css";
import {
  ArrowLeft,
  Share2,
} from "lucide-react";

import ShopHeader from "./ShopHeader";
import ShopAbout from "./ShopAbout";
import ShopProducts from "./ShopProducts";
import ShopReviews from "./ShopReviews";
import ShopGallery from "./ShopGallery";
import ShopCategories from "./ShopCategories";
import ShopOffers from "./ShopOffers";
import ShopContact from "./ShopContact";

const ShopDetails = () => {
  const handleBack = () => {
    console.log("Go Back");
  };

  const handleShare = () => {
    console.log("Share Shop Details");
  };

  return (
    <main className="animate__animated animate__fadeIn min-h-screen bg-gray-50 px-4 py-8 md:px-8">
      {/* Top Actions */}

      <div className="mx-auto mb-6 flex max-w-7xl items-center justify-between">
        <button
          type="button"
          onClick={handleBack}
          className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-gray-700 shadow-sm transition hover:bg-gray-100"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 font-semibold text-white transition hover:bg-green-700"
        >
          <Share2 size={18} />
          Share
        </button>
      </div>

      {/* Shop Header */}

      <div className="mx-auto max-w-7xl">
        <ShopHeader />

        {/* Main Content */}

        <div className="mt-10 space-y-10">
          {/* About */}

          <ShopAbout />

          {/* Categories */}

          <ShopCategories />

          {/* Gallery */}

          <ShopGallery />

          {/* Products */}

          <ShopProducts />

          {/* Offers */}

          <ShopOffers />

          {/* Reviews */}

          <ShopReviews />

          {/* Contact */}

          <ShopContact />
        </div>
      </div>
    </main>
  );
};

export default ShopDetails;