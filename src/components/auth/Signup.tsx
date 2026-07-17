// components/auth/Signup.tsx

import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  ShoppingBag,
  User,
} from "lucide-react";
import "animate.css";

interface SignupForm {
  fullname: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
}

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [form, setForm] = useState<SignupForm>({
    fullname: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value, checked, type } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const emailRegex =
      /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    if (!form.fullname.trim()) {
      alert("Full name is required.");
      return;
    }

    if (!emailRegex.test(form.email)) {
      alert("Please enter a valid email.");
      return;
    }

    if (form.phone.length < 10) {
      alert("Please enter a valid phone number.");
      return;
    }

    if (form.password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    if (!form.terms) {
      alert("Please accept Terms & Conditions.");
      return;
    }

    console.log(form);
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-gray-100 px-5 py-16">
      <div className="animate__animated animate__fadeInUp w-full max-w-lg rounded-3xl bg-white p-8 shadow-xl">
        {/* Header */}

        <div className="mb-8 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <ShoppingBag
              size={40}
              className="text-green-600"
            />
          </div>

          <h1 className="mt-5 text-3xl font-extrabold text-gray-900">
            Create Account
          </h1>

          <p className="mt-2 text-gray-500">
            Join VillageMart today
          </p>
        </div>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          {/* Full Name */}

          <div>
            <label className="mb-2 block font-medium">
              Full Name
            </label>

            <div className="flex items-center rounded-xl border px-4">
              <User
                size={18}
                className="text-green-600"
              />

              <input
                type="text"
                name="fullname"
                value={form.fullname}
                onChange={handleChange}
                placeholder="Enter full name"
                className="h-12 w-full px-3 outline-none"
              />
            </div>
          </div>

          {/* Email */}

          <div>
            <label className="mb-2 block font-medium">
              Email
            </label>

            <div className="flex items-center rounded-xl border px-4">
              <Mail
                size={18}
                className="text-green-600"
              />

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter email"
                className="h-12 w-full px-3 outline-none"
              />
            </div>
          </div>

          {/* Phone */}

          <div>
            <label className="mb-2 block font-medium">
              Phone Number
            </label>

            <div className="flex items-center rounded-xl border px-4">
              <Phone
                size={18}
                className="text-green-600"
              />

              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className="h-12 w-full px-3 outline-none"
              />
            </div>
          </div>

          {/* Password */}

          <div>
            <label className="mb-2 block font-medium">
              Password
            </label>

            <div className="flex items-center rounded-xl border px-4">
              <Lock
                size={18}
                className="text-green-600"
              />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Create password"
                className="h-12 w-full px-3 outline-none"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>
            </div>
          </div>

          {/* Confirm Password */}

          <div>
            <label className="mb-2 block font-medium">
              Confirm Password
            </label>

            <div className="flex items-center rounded-xl border px-4">
              <Lock
                size={18}
                className="text-green-600"
              />

              <input
                type={
                  showConfirmPassword ? "text" : "password"
                }
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
                className="h-12 w-full px-3 outline-none"
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
              >
                {showConfirmPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>
            </div>
          </div>

          {/* Terms */}

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="terms"
              checked={form.terms}
              onChange={handleChange}
              className="accent-green-600"
            />

            I agree to the Terms & Conditions
          </label>

          {/* Button */}

          <button
            type="submit"
            className="w-full rounded-xl bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700"
          >
            Create Account
          </button>

          {/* Login */}

          <p className="text-center text-gray-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-green-600 hover:underline"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
};

export default Signup;