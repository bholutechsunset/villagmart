// components/Contact.tsx

import "animate.css";
import type { FormEvent } from "react";
import {
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

const Contact = () => {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const values = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      message: formData.get("message"),
    };

    console.log(values);

    e.currentTarget.reset();
  };

  return (
    <section className="bg-gray-50 py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Heading */}

        <div className="animate__animated animate__fadeInUp mb-14 text-center">
          <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            Contact VillageMart
          </span>

          <h1 className="mt-5 text-3xl font-extrabold text-gray-900 md:text-5xl">
            Get In Touch With Us
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Have questions about orders, shops, or becoming a seller?
            Our team is here to help.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Contact Info */}

          <div className="animate__animated animate__fadeInLeft rounded-3xl bg-white p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900">
              Contact Information
            </h2>

            <p className="mt-3 text-gray-600">
              Connect with VillageMart for support and business queries.
            </p>

            <div className="mt-8 space-y-6">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-green-100 p-3 text-green-600">
                  <MapPin size={24} />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    Address
                  </h3>

                  <p className="text-sm text-gray-600">
                    Rajasthan, India
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-green-100 p-3 text-green-600">
                  <Phone size={24} />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    Phone
                  </h3>

                  <p className="text-sm text-gray-600">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-green-100 p-3 text-green-600">
                  <Mail size={24} />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900">
                    Email
                  </h3>

                  <p className="text-sm text-gray-600">
                    support@villagemart.com
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}

          <form
            onSubmit={handleSubmit}
            className="animate__animated animate__fadeInRight rounded-3xl bg-white p-8 shadow-lg"
          >
            <h2 className="text-2xl font-bold text-gray-900">
              Send Message
            </h2>

            <div className="mt-6 space-y-5">
              <input
                name="name"
                type="text"
                placeholder="Your Name"
                required
                className="h-14 w-full rounded-xl border border-gray-200 px-5 outline-none transition focus:border-green-600"
              />

              <input
                name="email"
                type="email"
                placeholder="Your Email"
                required
                className="h-14 w-full rounded-xl border border-gray-200 px-5 outline-none transition focus:border-green-600"
              />

              <input
                name="phone"
                type="tel"
                placeholder="Phone Number"
                required
                className="h-14 w-full rounded-xl border border-gray-200 px-5 outline-none transition focus:border-green-600"
              />

              <textarea
                name="message"
                placeholder="Your Message"
                required
                rows={5}
                className="w-full rounded-xl border border-gray-200 p-5 outline-none transition focus:border-green-600"
              />

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-4 font-semibold text-white transition hover:bg-green-700"
              >
                Send Message

                <Send size={18} />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;