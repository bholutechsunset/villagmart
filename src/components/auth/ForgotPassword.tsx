// components/auth/ForgotPassword.tsx

import{ useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, Send, ShoppingBag } from "lucide-react";
import "animate.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const emailRegex =
      /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    if (!email.trim()) {
      alert("Email is required.");
      return;
    }

    if (!emailRegex.test(email)) {
      alert("Please enter a valid email.");
      return;
    }

    console.log({
      email,
    });

    alert("Password reset link sent successfully.");
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-gray-100 px-5 py-16">
      <div className="animate__animated animate__fadeInUp w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
        {/* Header */}

        <div className="mb-8 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <ShoppingBag
              size={40}
              className="text-green-600"
            />
          </div>

          <h1 className="mt-5 text-3xl font-extrabold text-gray-900">
            Forgot Password
          </h1>

          <p className="mt-2 text-gray-500">
            Enter your registered email to receive a password reset link.
          </p>
        </div>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div>
            <label className="mb-2 block font-medium text-gray-700">
              Email Address
            </label>

            <div className="flex items-center rounded-xl border border-gray-300 px-4">
              <Mail
                size={18}
                className="text-green-600"
              />

              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="h-12 w-full px-3 outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700"
          >
            <Send size={18} />
            Send Reset Link
          </button>

          <Link
            to="/login"
            className="flex items-center justify-center gap-2 text-sm font-semibold text-green-600 hover:underline"
          >
            <ArrowLeft size={18} />
            Back to Login
          </Link>
        </form>
      </div>
    </section>
  );
};

export default ForgotPassword;