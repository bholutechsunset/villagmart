// components/NotFound.tsx

import "animate.css";
import { Home, SearchX, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-5 py-20">
      <div className="animate__animated animate__fadeInUp max-w-xl text-center">
        {/* Icon */}

        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100 text-green-600">
          <SearchX size={48} />
        </div>

        {/* Content */}

        <h1 className="mt-8 text-7xl font-extrabold text-green-600">
          404
        </h1>

        <h2 className="mt-4 text-3xl font-bold text-gray-900">
          Page Not Found
        </h2>

        <p className="mt-4 text-gray-600">
          Sorry, the page you are looking for does not exist. 
          Explore VillageMart and discover amazing local stores.
        </p>

        {/* Actions */}

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-8 py-3 font-semibold text-white transition hover:bg-green-700"
          >
            <Home size={18} />
            Go Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="flex items-center justify-center gap-2 rounded-xl border border-green-600 px-8 py-3 font-semibold text-green-600 transition hover:bg-green-600 hover:text-white"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>
      </div>
    </section>
  );
};

export default NotFound;