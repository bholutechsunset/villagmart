// components/auth/AuthLayout.tsx

import { Outlet } from "react-router-dom";
import "animate.css";
import AuthBanner from "./AuthBanner";

const AuthLayout = () => {
  return (
    <section className="min-h-screen bg-gray-100">
      <div className="mx-auto flex min-h-screen max-w-7xl">
        {/* Left Banner */}

        <AuthBanner />

        {/* Right Content */}

        <main className="animate__animated animate__fadeInRight flex w-full items-center justify-center p-6 lg:w-1/2 lg:p-12">
          <div className="w-full max-w-md">
            <Outlet />
          </div>
        </main>
      </div>
    </section>
  );
};

export default AuthLayout;