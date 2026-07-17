// components/auth/Divider.tsx

import "animate.css";

interface DividerProps {
  text?: string;
}

const Divider = ({
  text = "OR",
}: DividerProps) => {
  return (
    <div className="animate__animated animate__fadeIn my-6 flex items-center">
      <div className="h-px flex-1 bg-gray-300" />

      <span className="mx-4 rounded-full bg-gray-100 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-gray-500">
        {text}
      </span>

      <div className="h-px flex-1 bg-gray-300" />
    </div>
  );
};

export default Divider;