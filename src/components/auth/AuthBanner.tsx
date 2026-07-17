// components/auth/AuthBanner.tsx

import "animate.css";
import {
  BadgeCheck,
  ShieldCheck,
  ShoppingBag,
  Store,
  Truck,
  Users,
} from "lucide-react";

const features = [
  {
    id: 1,
    title: "Trusted Local Shops",
    icon: <Store size={22} />,
  },
  {
    id: 2,
    title: "Fresh Daily Products",
    icon: <ShoppingBag size={22} />,
  },
  {
    id: 3,
    title: "Fast Local Delivery",
    icon: <Truck size={22} />,
  },
  {
    id: 4,
    title: "Secure Payments",
    icon: <ShieldCheck size={22} />,
  },
];

const stats = [
  {
    id: 1,
    value: "500+",
    label: "Local Shops",
  },
  {
    id: 2,
    value: "20K+",
    label: "Customers",
  },
  {
    id: 3,
    value: "10K+",
    label: "Products",
  },
];

const AuthBanner = () => {
  return (
    <div className="animate__animated animate__fadeInLeft hidden min-h-screen flex-col justify-between bg-gradient-to-br from-green-700 via-green-600 to-emerald-500 p-12 text-white lg:flex lg:w-1/2">
      {/* Logo */}

      <div>
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
            <ShoppingBag size={34} />
          </div>

          <div>
            <h1 className="text-3xl font-extrabold">
              VillageMart
            </h1>

            <p className="text-green-100">
              Empowering Local Shopkeepers
            </p>
          </div>
        </div>

        <h2 className="mt-14 text-5xl font-extrabold leading-tight">
          Shop Local,
          <br />
          Support Local.
        </h2>

        <p className="mt-6 max-w-md text-lg leading-8 text-green-100">
          Discover trusted nearby stores, fresh products,
          secure payments and fast delivery—all in one
          marketplace.
        </p>
      </div>

      {/* Features */}

      <div className="space-y-5">
        {features.map((feature) => (
          <div
            key={feature.id}
            className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 backdrop-blur"
          >
            <div className="rounded-xl bg-white/20 p-3">
              {feature.icon}
            </div>

            <span className="font-semibold">
              {feature.title}
            </span>

            <BadgeCheck
              size={18}
              className="ml-auto"
            />
          </div>
        ))}
      </div>

      {/* Stats */}

      <div className="grid grid-cols-3 gap-5">
        {stats.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl bg-white/10 p-5 text-center backdrop-blur"
          >
            <h3 className="text-3xl font-extrabold">
              {item.value}
            </h3>

            <p className="mt-2 text-green-100">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      {/* Bottom */}

      <div className="flex items-center gap-3 border-t border-white/20 pt-8 text-green-100">
        <Users size={20} />

        <p>
          Join thousands of customers supporting local
          businesses every day.
        </p>
      </div>
    </div>
  );
};

export default AuthBanner;