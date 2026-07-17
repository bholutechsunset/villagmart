// components/shop/ShopContact.tsx

import { useState, type FormEvent } from "react";
import "animate.css";
import {
  Clock3,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const ShopContact = () => {
  const [form, setForm] = useState<ContactForm>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.subject ||
      !form.message
    ) {
      alert("Please fill all fields.");
      return;
    }

    console.log(form);

    alert("Message sent successfully.");
  };

  return (
    <section className="animate__animated animate__fadeInUp rounded-3xl bg-white p-8 shadow-sm">
      {/* Header */}

      <div className="mb-10">
        <h2 className="text-3xl font-bold text-gray-900">
          Contact Shop
        </h2>

        <p className="mt-2 text-gray-500">
          Get in touch with the shop owner for any queries.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Contact Info */}

        <div className="space-y-6">
          <div className="flex items-start gap-4 rounded-2xl bg-gray-50 p-5">
            <MapPin className="mt-1 text-green-600" />

            <div>
              <h3 className="font-semibold text-gray-900">
                Address
              </h3>

              <p className="text-gray-600">
                Main Market, Jaipur, Rajasthan
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-2xl bg-gray-50 p-5">
            <Phone className="mt-1 text-green-600" />

            <div>
              <h3 className="font-semibold text-gray-900">
                Phone
              </h3>

              <p className="text-gray-600">
                +91 9876543210
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-2xl bg-gray-50 p-5">
            <Mail className="mt-1 text-green-600" />

            <div>
              <h3 className="font-semibold text-gray-900">
                Email
              </h3>

              <p className="text-gray-600">
                support@villagemart.com
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-2xl bg-gray-50 p-5">
            <Clock3 className="mt-1 text-green-600" />

            <div>
              <h3 className="font-semibold text-gray-900">
                Opening Hours
              </h3>

              <p className="text-gray-600">
                08:00 AM - 09:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form */}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-green-600"
          />

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-green-600"
          />

          <input
            type="text"
            name="subject"
            value={form.subject}
            onChange={handleChange}
            placeholder="Subject"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-green-600"
          />

          <textarea
            rows={5}
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Write your message..."
            className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-green-600"
          />

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700"
          >
            <Send size={18} />
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default ShopContact;