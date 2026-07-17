// components/home/WhyChooseUs.tsx

import "animate.css";
import {
  BadgeCheck,
  Headphones,
  Leaf,
  ShieldCheck,
  Store,
  Truck,
} from "lucide-react";

interface Feature {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const features: Feature[] = [
  {
    id: 1,
    title: "Trusted Local Shops",
    description:
      "Shop from verified nearby stores and support local businesses in your village.",
    icon: <Store size={32} />,
  },
  {
    id: 2,
    title: "Fresh Quality Products",
    description:
      "Get fresh groceries, vegetables, dairy and daily essentials from trusted sellers.",
    icon: <Leaf size={32} />,
  },
  {
    id: 3,
    title: "Safe & Secure Shopping",
    description:
      "Your orders and payments are protected with a reliable shopping experience.",
    icon: <ShieldCheck size={32} />,
  },
  {
    id: 4,
    title: "Fast Delivery",
    description:
      "Receive your products quickly from nearby stores with local delivery.",
    icon: <Truck size={32} />,
  },
  {
    id: 5,
    title: "Verified Sellers",
    description:
      "Every shop partner is verified to provide better customer service.",
    icon: <BadgeCheck size={32} />,
  },
  {
    id: 6,
    title: "Customer Support",
    description:
      "Get help whenever you need it with our dedicated support team.",
    icon: <Headphones size={32} />,
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Heading */}

        <div className="animate__animated animate__fadeInUp mb-14 text-center">
          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            Why VillageMart
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-gray-900 md:text-5xl">
            Why Choose Us?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            We connect customers with local shopkeepers to create a simple,
            trusted and digital shopping experience.
          </p>
        </div>

        {/* Features */}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="animate__animated animate__fadeInUp group rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-green-500 hover:shadow-xl"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-600 transition group-hover:bg-green-600 group-hover:text-white">
                {feature.icon}
              </div>

              <h3 className="mt-6 text-xl font-bold text-gray-900">
                {feature.title}
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}

        <div className="animate__animated animate__fadeInUp mt-14 rounded-3xl bg-gradient-to-r from-green-600 to-emerald-600 p-8 text-center text-white md:p-12">
          <h3 className="text-3xl font-extrabold">
            Bringing Villages Online 🌱
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-green-50">
            VillageMart helps small shopkeepers grow digitally while giving
            customers a convenient local shopping experience.
          </p>

          <button
            onClick={() =>
              console.log("Join VillageMart clicked")
            }
            className="mt-8 rounded-xl bg-white px-8 py-3 font-semibold text-green-700 transition hover:bg-green-50"
          >
            Join VillageMart
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;