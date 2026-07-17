import {
  ArrowRight,
  MapPin,
  Search,
  ShoppingBag,
  Store,
  Truck,
} from "lucide-react";
import "animate.css";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-green-50 via-white to-emerald-50">
      {/* Background */}
      <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-green-200/30 blur-3xl" />
      <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-emerald-200/30 blur-3xl" />

      <div className="mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-between gap-12 px-5 py-16 lg:flex-row lg:px-8">
        {/* Left Content */}
        <div className="max-w-2xl animate__animated animate__fadeInLeft">
          <span className="inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            🌿 India's Local Digital Marketplace
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Shop From
            <span className="text-green-600"> Nearby Local Stores </span>
            With VillageMart
          </h1>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            Discover trusted village shops, grocery stores, dairy products,
            fruits, vegetables and daily essentials delivered quickly to your
            doorstep while supporting local businesses.
          </p>

          {/* Search */}
          <form
            onSubmit={(e) => {
              e.preventDefault();

              const form = new FormData(e.currentTarget);

              console.log({
                location: form.get("location"),
                search: form.get("search"),
              });
            }}
            className="mt-10"
          >
            <div className="flex flex-col gap-4 rounded-2xl bg-white p-3 shadow-xl lg:flex-row">
              <div className="flex flex-1 items-center gap-3 rounded-xl border px-4">
                <MapPin className="text-green-600" size={20} />

                <input
                  name="location"
                  type="text"
                  placeholder="Enter your village"
                  className="h-12 w-full outline-none"
                  required
                />
              </div>

              <div className="flex flex-1 items-center gap-3 rounded-xl border px-4">
                <Search className="text-green-600" size={20} />

                <input
                  name="search"
                  type="text"
                  placeholder="Search products..."
                  className="h-12 w-full outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-8 py-4 font-semibold text-white transition hover:bg-green-700"
              >
                Search
                <Search size={18} />
              </button>
            </div>
          </form>

          {/* CTA */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <button className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-8 py-4 font-semibold text-white transition hover:bg-green-700">
              Shop Now
              <ShoppingBag size={20} />
            </button>

            <button className="flex items-center justify-center gap-2 rounded-xl border border-green-600 px-8 py-4 font-semibold text-green-600 transition hover:bg-green-600 hover:text-white">
              Become Seller
              <ArrowRight size={20} />
            </button>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-3 gap-6">
            <div>
              <h2 className="text-3xl font-bold text-green-600">10K+</h2>
              <p className="mt-1 text-gray-600">Products</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-green-600">500+</h2>
              <p className="mt-1 text-gray-600">Village Stores</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-green-600">25K+</h2>
              <p className="mt-1 text-gray-600">Happy Customers</p>
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="animate__animated animate__fadeInRight relative w-full max-w-lg">
          <div className="rounded-3xl bg-white p-8 shadow-2xl">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900">
                  VillageMart
                </h3>

                <p className="text-sm text-gray-500">
                  Har Gaon Ki Digital Dukaan
                </p>
              </div>

              <Store className="text-green-600" size={40} />
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-4 rounded-2xl bg-green-50 p-4">
                <div className="rounded-xl bg-green-600 p-3 text-white">
                  <ShoppingBag size={22} />
                </div>

                <div>
                  <h4 className="font-semibold">Fresh Grocery</h4>
                  <p className="text-sm text-gray-500">
                    Daily essentials nearby
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl bg-orange-50 p-4">
                <div className="rounded-xl bg-orange-500 p-3 text-white">
                  <Truck size={22} />
                </div>

                <div>
                  <h4 className="font-semibold">Fast Delivery</h4>
                  <p className="text-sm text-gray-500">
                    Delivered within hours
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl bg-blue-50 p-4">
                <div className="rounded-xl bg-blue-600 p-3 text-white">
                  <Store size={22} />
                </div>

                <div>
                  <h4 className="font-semibold">Trusted Shops</h4>
                  <p className="text-sm text-gray-500">
                    Verified local sellers
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl bg-gradient-to-r from-green-600 to-emerald-500 p-6 text-center text-white">
              <h3 className="text-2xl font-bold">Support Local Businesses ❤️</h3>

              <p className="mt-2 text-sm">
                Every order helps a nearby shopkeeper grow digitally.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;