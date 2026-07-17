// components/auth/ResendOtp.tsx

import { useEffect, useState } from "react";
import { RotateCw } from "lucide-react";
import "animate.css";

interface ResendOtpProps {
  initialTime?: number;
  onResend?: () => void;
}

const ResendOtp = ({
  initialTime = 30,
  onResend,
}: ResendOtpProps) => {
  const [timeLeft, setTimeLeft] = useState(initialTime);

  useEffect(() => {
    if (timeLeft === 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleResend = () => {
    console.log("Resend OTP");

    onResend?.();

    setTimeLeft(initialTime);
  };

  return (
    <div className="animate__animated animate__fadeIn text-center">
      {timeLeft > 0 ? (
        <p className="text-sm text-gray-500">
          Resend OTP in{" "}
          <span className="font-semibold text-green-600">
            {timeLeft}s
          </span>
        </p>
      ) : (
        <button
          type="button"
          onClick={handleResend}
          className="inline-flex items-center gap-2 rounded-lg px-4 py-2 font-semibold text-green-600 transition hover:bg-green-50"
        >
          <RotateCw size={18} />
          Resend OTP
        </button>
      )}
    </div>
  );
};

export default ResendOtp;