// components/auth/VerifyOtp.tsx

import { useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ShieldCheck, RotateCw } from "lucide-react";
import "animate.css";

const OTP_LENGTH = 6;

const VerifyOtp = () => {
  const [otp, setOtp] = useState<string[]>(
    Array(OTP_LENGTH).fill("")
  );

  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const handleChange = (
    index: number,
    value: string
  ) => {
    if (!/^\d?$/.test(value)) return;

    const updatedOtp = [...otp];
    updatedOtp[index] = value;
    setOtp(updatedOtp);

    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (
      e.key === "Backspace" &&
      !otp[index] &&
      index > 0
    ) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const code = otp.join("");

    if (code.length !== OTP_LENGTH) {
      alert("Please enter the complete OTP.");
      return;
    }

    console.log({
      otp: code,
    });

    alert("OTP Verified Successfully.");
  };

  const handleResendOtp = () => {
    console.log("Resend OTP");
    alert("OTP sent successfully.");
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-gray-100 px-5 py-16">
      <div className="animate__animated animate__fadeInUp w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
        {/* Header */}

        <div className="mb-8 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <ShieldCheck
              size={40}
              className="text-green-600"
            />
          </div>

          <h1 className="mt-5 text-3xl font-extrabold text-gray-900">
            Verify OTP
          </h1>

          <p className="mt-2 text-gray-500">
            Enter the 6-digit verification code sent to your
            email or mobile number.
          </p>
        </div>

        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="space-y-8"
        >
          <div className="flex justify-center gap-3">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(element) => {
                  inputRefs.current[index] = element;
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) =>
                  handleChange(index, e.target.value)
                }
                onKeyDown={(e) =>
                  handleKeyDown(index, e)
                }
                className="h-14 w-14 rounded-xl border border-gray-300 text-center text-xl font-bold outline-none transition focus:border-green-600"
              />
            ))}
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700"
          >
            Verify OTP
          </button>
        </form>

        {/* Actions */}

        <div className="mt-6 space-y-4 text-center">
          <button
            onClick={handleResendOtp}
            className="inline-flex items-center gap-2 font-semibold text-green-600 hover:underline"
          >
            <RotateCw size={18} />
            Resend OTP
          </button>

          <div>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-sm font-semibold text-green-600 hover:underline"
            >
              <ArrowLeft size={18} />
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VerifyOtp;