import { Store, Leaf } from "lucide-react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  className?: string;
}

const Logo = ({
  size = "sm",
  showTagline = true,
  className = "",
}: LogoProps) => {
  const sizes = {
    sm: {
      wrapper: "w-10 h-10",
      icon: "w-5 h-5",
      leaf: "w-3 h-3",
      title: "text-xl",
      tagline: "text-xs",
    },
    md: {
      wrapper: "w-12 h-12",
      icon: "w-6 h-6",
      leaf: "w-3.5 h-3.5",
      title: "text-2xl",
      tagline: "text-sm",
    },
    lg: {
      wrapper: "w-16 h-16",
      icon: "w-8 h-8",
      leaf: "w-4 h-4",
      title: "text-4xl",
      tagline: "text-base",
    },
  };

  const current = sizes[size];

  return (
    <div
      className={`inline-flex select-none items-center gap-3 ${className}`}
    >
      {/* Logo Icon */}
      <div className="relative">
        <div
          className={`flex ${current.wrapper} items-center justify-center rounded-2xl bg-gradient-to-br from-green-600 via-emerald-500 to-green-700 shadow-lg`}
        >
          <Store
            className={`${current.icon} text-white`}
            strokeWidth={2.2}
          />
        </div>

        <div className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-white shadow-md">
          <Leaf
            className={`${current.leaf} text-green-600`}
            strokeWidth={2.5}
          />
        </div>
      </div>

      {/* Brand */}
      <div className="flex flex-col">
        <h1
          className={`leading-none font-extrabold tracking-tight ${current.title}`}
        >
          <span className="text-green-700">Village</span>
          <span className="text-slate-900">Mart</span>
        </h1>

        {showTagline && (
          <p
            className={`mt-1 font-medium tracking-wide text-slate-500 ${current.tagline}`}
          >
            Har Gaon Ki Digital Dukaan
          </p>
        )}
      </div>
    </div>
  );
};

export default Logo;