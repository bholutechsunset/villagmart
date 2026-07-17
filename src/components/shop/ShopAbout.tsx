// components/shop/ShopAbout.tsx

import "animate.css";
import {
  CalendarDays,
  Clock3,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Store,
  Truck,
} from "lucide-react";

const ShopAbout = () => {
  const shop = {
    name: "Sharma Kirana Store",
    owner: "Ramesh Sharma",
    description:
      "Sharma Kirana Store has been serving the local community with quality groceries, dairy products, fresh vegetables, beverages, and household essentials for over 15 years. Our goal is to provide premium products at affordable prices with fast local delivery and excellent customer service.",
    address: "Main Market, Jaipur, Rajasthan",
    phone: "+91 9876543210",
    email: "support@villagemart.com",
    openingHours: "08:00 AM - 09:00 PM",
    established: "2009",
    delivery: "Available Within 10 KM",
  };

  const handleContact = () => {
    console.log(shop);
  };

  return (
    <section className="animate__animated animate__fadeInUp rounded-3xl bg-white p-8 shadow-sm">
      {/* Heading */}

      <div className="mb-8 flex items-center gap-3">
        <Store className="text-green-600" />

        <h2 className="text-3xl font-bold text-gray-900">
          About Shop
        </h2>
      </div>

      {/* Description */}

      <div className="space-y-5">
        <h3 className="text-2xl font-bold text-gray-900">
          {shop.name}
        </h3>

        <p className="leading-8 text-gray-600">
          {shop.description}
        </p>
      </div>

      {/* Information */}

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="flex items-start gap-4 rounded-2xl bg-gray-50 p-5">
          <MapPin className="mt-1 text-green-600" />
          <div>
            <h4 className="font-semibold text-gray-900">
              Address
            </h4>
            <p className="text-gray-600">{shop.address}</p>
          </div>
        </div>

        <div className="flex items-start gap-4 rounded-2xl bg-gray-50 p-5">
          <Phone className="mt-1 text-green-600" />
          <div>
            <h4 className="font-semibold text-gray-900">
              Phone
            </h4>
            <p className="text-gray-600">{shop.phone}</p>
          </div>
        </div>

        <div className="flex items-start gap-4 rounded-2xl bg-gray-50 p-5">
          <Mail className="mt-1 text-green-600" />
          <div>
            <h4 className="font-semibold text-gray-900">
              Email
            </h4>
            <p className="text-gray-600">{shop.email}</p>
          </div>
        </div>

        <div className="flex items-start gap-4 rounded-2xl bg-gray-50 p-5">
          <Clock3 className="mt-1 text-green-600" />
          <div>
            <h4 className="font-semibold text-gray-900">
              Opening Hours
            </h4>
            <p className="text-gray-600">
              {shop.openingHours}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4 rounded-2xl bg-gray-50 p-5">
          <CalendarDays className="mt-1 text-green-600" />
          <div>
            <h4 className="font-semibold text-gray-900">
              Established
            </h4>
            <p className="text-gray-600">
              {shop.established}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4 rounded-2xl bg-gray-50 p-5">
          <Truck className="mt-1 text-green-600" />
          <div>
            <h4 className="font-semibold text-gray-900">
              Delivery
            </h4>
            <p className="text-gray-600">
              {shop.delivery}
            </p>
          </div>
        </div>
      </div>

      {/* Features */}

      <div className="mt-10 rounded-2xl bg-green-50 p-6">
        <h3 className="mb-5 text-xl font-bold text-gray-900">
          Why Shop With Us?
        </h3>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="flex items-center gap-3">
            <ShieldCheck className="text-green-600" />
            <span>Trusted Local Seller</span>
          </div>

          <div className="flex items-center gap-3">
            <Truck className="text-green-600" />
            <span>Fast Local Delivery</span>
          </div>

          <div className="flex items-center gap-3">
            <Store className="text-green-600" />
            <span>Quality Products</span>
          </div>
        </div>
      </div>

      {/* Owner */}

      <div className="mt-10 rounded-2xl border p-6">
        <h3 className="text-xl font-bold text-gray-900">
          Shop Owner
        </h3>

        <p className="mt-3 text-gray-600">
          <span className="font-semibold">
            {shop.owner}
          </span>{" "}
          is committed to delivering quality products and
          building long-term relationships with customers in
          the local community.
        </p>
      </div>

      {/* Action */}

      <button
        onClick={handleContact}
        className="mt-8 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
      >
        Contact Shop
      </button>
    </section>
  );
};

export default ShopAbout;