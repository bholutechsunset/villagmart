
// components/home/Newsletter.tsx

import { useState, type FormEvent} from "react";
import { Bell, Mail, Send } from "lucide-react";
import "animate.css";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim()) {
      alert("Please enter your email.");
      return;
    }

    const emailRegex =
      /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    console.log({
      email,
    });

    alert("Thanks for subscribing to VillageMart!");

    setEmail("");
  };

  return (
    <section className="bg-gradient-to-r from-green-600 via-emerald-600 to-green-700 py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="animate__animated animate__fadeInUp overflow-hidden rounded-3xl bg-white p-8 shadow-2xl lg:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            {/* Left Content */}

            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 font-medium text-green-700">
                <Bell size={18} />

                Newsletter
              </div>

              <h2 className="mt-6 text-3xl font-extrabold text-gray-900 md:text-5xl">
                Stay Updated With
                <span className="text-green-600">
                  {" "}
                  VillageMart
                </span>
              </h2>

              <p className="mt-5 text-lg leading-8 text-gray-600">
                Subscribe to receive exclusive offers, local shop updates,
                seasonal discounts and the latest products from trusted
                nearby stores.
              </p>
            </div>

            {/* Right Content */}

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <div className="flex items-center gap-3 rounded-2xl border border-gray-200 px-5 shadow-sm">
                <Mail
                  size={20}
                  className="text-green-600"
                />

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-14 w-full outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-green-600 py-4 font-semibold text-white transition hover:bg-green-700"
              >
                Subscribe Now

                <Send size={18} />
              </button>

              <p className="text-center text-sm text-gray-500">
                No spam. Unsubscribe anytime.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
