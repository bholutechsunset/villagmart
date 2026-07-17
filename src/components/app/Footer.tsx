

import Logo from "../shared/Logo";
import {
  Mail,
  MapPin,
  Phone,
  ArrowRight,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

interface FooterLink {
  id: number;
  title: string;
  href: string;
}

const quickLinks: FooterLink[] = [
  {
    id: 1,
    title: "Home",
    href: "/",
  },
  {
    id: 2,
    title: "Categories",
    href: "/categories",
  },
  {
    id: 3,
    title: "Shops",
    href: "/shops",
  },
  {
    id: 4,
    title: "Become Seller",
    href: "/seller",
  },
  {
    id: 5,
    title: "Contact",
    href: "/contact",
  },
];

const categories: FooterLink[] = [
  {
    id: 1,
    title: "Groceries",
    href: "/categories/groceries",
  },
  {
    id: 2,
    title: "Vegetables",
    href: "/categories/vegetables",
  },
  {
    id: 3,
    title: "Fruits",
    href: "/categories/fruits",
  },
  {
    id: 4,
    title: "Dairy",
    href: "/categories/dairy",
  },
  {
    id: 5,
    title: "Household",
    href: "/categories/household",
  },
];

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}

          <div>
            <Logo />

            <p className="mt-5 text-sm leading-7 text-gray-600">
              VillageMart is a modern digital marketplace helping local
              shopkeepers grow their businesses while giving customers an easy
              way to shop from trusted nearby stores.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="#"
                className="rounded-xl border border-gray-200 p-3 transition-all duration-300 hover:border-green-600 hover:bg-green-600 hover:text-white"
              >
                <FaFacebookF size={16} />
              </a>

              <a
                href="#"
                className="rounded-xl border border-gray-200 p-3 transition-all duration-300 hover:border-pink-500 hover:bg-pink-500 hover:text-white"
              >
                <FaInstagram size={16} />
              </a>

              <a
                href="#"
                className="rounded-xl border border-gray-200 p-3 transition-all duration-300 hover:border-black hover:bg-black hover:text-white"
              >
                <FaXTwitter size={16} />
              </a>

              <a
                href="#"
                className="rounded-xl border border-gray-200 p-3 transition-all duration-300 hover:border-blue-600 hover:bg-blue-600 hover:text-white"
              >
                <FaLinkedinIn size={16} />
              </a>

              <a
                href="#"
                className="rounded-xl border border-gray-200 p-3 transition-all duration-300 hover:border-red-600 hover:bg-red-600 hover:text-white"
              >
                <FaYoutube size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="mb-6 text-lg font-bold text-gray-900">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="group flex items-center gap-2 text-gray-600 transition hover:text-green-600"
                  >
                    <ArrowRight
                      size={15}
                      className="transition group-hover:translate-x-1"
                    />
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}

          <div>
            <h3 className="mb-6 text-lg font-bold text-gray-900">
              Categories
            </h3>

            <ul className="space-y-4">
              {categories.map((category) => (
                <li key={category.id}>
                  <a
                    href={category.href}
                    className="group flex items-center gap-2 text-gray-600 transition hover:text-green-600"
                  >
                    <ArrowRight
                      size={15}
                      className="transition group-hover:translate-x-1"
                    />
                    {category.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}

          <div>
            <h3 className="mb-6 text-lg font-bold text-gray-900">
              Contact Us
            </h3>

            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <MapPin
                  size={20}
                  className="mt-1 text-green-600"
                />

                <p className="text-sm leading-6 text-gray-600">
                  Jaipur, Rajasthan,
                  <br />
                  India
                </p>
              </div>

              <a
                href="tel:+919999999999"
                className="flex items-center gap-3 text-sm text-gray-600 transition hover:text-green-600"
              >
                <Phone
                  size={20}
                  className="text-green-600"
                />

                +91 99999 99999
              </a>

              <a
                href="mailto:support@villagemart.com"
                className="flex items-center gap-3 text-sm text-gray-600 transition hover:text-green-600"
              >
                <Mail
                  size={20}
                  className="text-green-600"
                />

                support@villagemart.com
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}

        <div className="my-10 border-t border-gray-200" />

        {/* Bottom Footer */}

        <div className="flex flex-col items-center justify-between gap-5 text-center md:flex-row">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} VillageMart. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <a
              href="/privacy-policy"
              className="text-sm text-gray-500 transition hover:text-green-600"
            >
              Privacy Policy
            </a>

            <a
              href="/terms-and-conditions"
              className="text-sm text-gray-500 transition hover:text-green-600"
            >
              Terms & Conditions
            </a>

            <a
              href="/refund-policy"
              className="text-sm text-gray-500 transition hover:text-green-600"
            >
              Refund Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


