// components/app/Navbar.tsx

import { useState } from "react";
import {
  Heart,
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
  ChevronDown,
} from "lucide-react";
import Logo from "../shared/Logo";

interface NavItem {
  id: number;
  title: string;
  href: string;
}

const navItems: NavItem[] = [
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
    title: "Offers",
    href: "/offers",
  },
  {
    id: 5,
    title: "Contact",
    href: "/contact",
  },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log({
      search,
    });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur-lg">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 lg:px-8">
        {/* Logo */}

        <Logo />

        {/* Desktop Navigation */}

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="font-medium text-gray-700 transition hover:text-green-600"
            >
              {item.title}
            </a>
          ))}
        </nav>

        {/* Search */}

        <form
          onSubmit={handleSearch}
          className="hidden w-full max-w-sm lg:block"
        >
          <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4">
            <Search size={18} className="text-gray-500" />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-12 w-full bg-transparent px-3 outline-none"
            />
          </div>
        </form>

        {/* Right Section */}

        <div className="hidden items-center gap-5 lg:flex">
          <button className="relative">
            <Heart className="text-gray-700" />

            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-green-600 text-xs text-white">
              2
            </span>
          </button>

          <button className="relative">
            <ShoppingCart className="text-gray-700" />

            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-green-600 text-xs text-white">
              4
            </span>
          </button>

          <button className="flex items-center gap-2 rounded-xl border px-4 py-2 transition hover:border-green-600">
            <User size={18} />

            <span>Account</span>

            <ChevronDown size={16} />
          </button>
        </div>

        {/* Mobile Button */}

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="rounded-lg p-2 lg:hidden"
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}

      {isMenuOpen && (
        <div className="border-t bg-white lg:hidden">
          <div className="space-y-5 p-5">
            {/* Search */}

            <form onSubmit={handleSearch}>
              <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4">
                <Search size={18} className="text-gray-500" />

                <input
                  type="text"
                  placeholder="Search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-12 w-full bg-transparent px-3 outline-none"
                />
              </div>
            </form>

            {/* Navigation */}

            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="font-medium text-gray-700 transition hover:text-green-600"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.title}
                </a>
              ))}
            </nav>

            {/* Actions */}

            <div className="grid grid-cols-3 gap-4 pt-2">
              <button className="flex flex-col items-center gap-2 rounded-xl border p-3">
                <Heart />

                <span className="text-sm">Wishlist</span>
              </button>

              <button className="flex flex-col items-center gap-2 rounded-xl border p-3">
                <ShoppingCart />

                <span className="text-sm">Cart</span>
              </button>

              <button className="flex flex-col items-center gap-2 rounded-xl border p-3">
                <User />

                <span className="text-sm">Account</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;