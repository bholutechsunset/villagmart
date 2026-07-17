
// components/home/Testimonials.tsx

import "animate.css";
import { Quote, Star } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  location: string;
  review: string;
  rating: number;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Ramesh Kumar",
    location: "Jaipur Village",
    review:
      "VillageMart made shopping very easy. I can order daily groceries from nearby shops without leaving my home.",
    rating: 5,
    avatar: "RK",
  },
  {
    id: 2,
    name: "Sita Devi",
    location: "Ajmer",
    review:
      "The local shop delivery is very fast and products are always fresh. I love supporting nearby stores.",
    rating: 5,
    avatar: "SD",
  },
  {
    id: 3,
    name: "Mohan Singh",
    location: "Kota",
    review:
      "As a shop owner, VillageMart helped my small business reach more customers digitally.",
    rating: 4,
    avatar: "MS",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Heading */}

        <div className="animate__animated animate__fadeInUp mb-14 text-center">
          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            Customer Reviews
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-gray-900 md:text-5xl">
            What People Say About VillageMart
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Real experiences from customers and local shopkeepers who trust
            VillageMart.
          </p>
        </div>

        {/* Testimonials */}

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="animate__animated animate__fadeInUp rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Quote Icon */}

              <div className="flex justify-between">
                <Quote
                  size={40}
                  className="text-green-600"
                />

                <div className="flex gap-1">
                  {Array.from({ length: item.rating }).map((_, index) => (
                    <Star
                      key={index}
                      size={18}
                      fill="currentColor"
                      className="text-yellow-400"
                    />
                  ))}
                </div>
              </div>

              {/* Review */}

              <p className="mt-6 leading-7 text-gray-600">
                "{item.review}"
              </p>

              {/* User */}

              <div className="mt-8 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-600 font-bold text-white">
                  {item.avatar}
                </div>

                <div>
                  <h3 className="font-bold text-gray-900">
                    {item.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {item.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

