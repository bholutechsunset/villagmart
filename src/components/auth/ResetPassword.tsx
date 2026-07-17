// components/auth/ResetPassword.tsx

import{ useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  ShoppingBag,
} from "lucide-react";
import "animate.css";

interface ResetPasswordForm {
  password: string;
  confirmPassword: string;
}

const ResetPassword = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [form, setForm] = useState<ResetPasswordForm>({
    password: "",
    confirmPassword: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (form.password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    console.log(form);

    alert("Password reset successfully.");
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
            Reset Password
          </h1>

          <p className="mt-2 text-gray-500">
            Create a new password for your VillageMart account.
          </p>
        </div>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          {/* New Password */}

          <div>
            <label className="mb-2 block font-medium text-gray-700">
              New Password
            </label>

            <div className="flex items-center rounded-xl border border-gray-300 px-4">
              <Lock
                size={18}
                className="text-green-600"
              />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter new password"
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
            <label className="mb-2 block font-medium text-gray-700">
              Confirm Password
            </label>

            <div className="flex items-center rounded-xl border border-gray-300 px-4">
              <Lock
                size={18}
                className="text-green-600"
              />

              <input
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm new password"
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

          {/* Submit */}

          <button
            type="submit"
            className="w-full rounded-xl bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700"
          >
            Reset Password
          </button>

          {/* Back to Login */}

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

export default ResetPassword;