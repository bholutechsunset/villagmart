// components/auth/AuthHeader.tsx

import "animate.css";
import { ShoppingBag } from "lucide-react";

interface AuthHeaderProps {
  title: string;
  subtitle: string;
}

const AuthHeader = ({
  title,
  subtitle,
}: AuthHeaderProps) => {
  return (
    <div className="animate__animated animate__fadeInDown mb-8 text-center">
      {/* Logo */}

      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
        <ShoppingBag
          size={40}
          className="text-green-600"
        />
      </div>

      {/* Brand */}

      <h2 className="mt-4 text-2xl font-extrabold text-green-600">
        VillageMart
      </h2>

      {/* Title */}

      <h1 className="mt-3 text-3xl font-extrabold text-gray-900">
        {title}
      </h1>

      {/* Subtitle */}

      <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-gray-500">
        {subtitle}
      </p>
    </div>
  );
};

export default AuthHeader;