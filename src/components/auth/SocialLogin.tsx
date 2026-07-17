// components/auth/SocialLogin.tsx

import "animate.css";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";

const SocialLogin = () => {
  const handleGoogleLogin = () => {
    console.log("Google Login");
  };

  const handleGithubLogin = () => {
    console.log("GitHub Login");
  };

  return (
    <div className="animate__animated animate__fadeInUp space-y-4">
      <button
        type="button"
        onClick={handleGoogleLogin}
        className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-300 bg-white px-4 py-3 font-semibold text-gray-700 transition hover:border-green-600 hover:bg-green-50"
      >
        <FcGoogle size={24} />

        <span>Continue with Google</span>
      </button>

      <button
        type="button"
        onClick={handleGithubLogin}
        className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-300 bg-white px-4 py-3 font-semibold text-gray-700 transition hover:border-green-600 hover:bg-green-50"
      >
        <FaGithub
          size={24}
          className="text-gray-900"
        />

        <span>Continue with GitHub</span>
      </button>
    </div>
  );
};

export default SocialLogin;