import { Link } from "react-router";

export function SayaIntroButton() {
  return (
    <div className="flex justify-center mt-24">
      <div className="flex items-center bg-white rounded-full shadow-xl border border-gray-200 overflow-hidden">
        {/* Left side - Yellow background with "Introduction Saya" */}
        <Link to="/introducing-saya" className="flex items-center p-1">
          <div className="bg-[#89E03D] hover:bg-[#77C335] transition-colors duration-200 px-6 pt-2 pb-3 rounded-full opacity-80">
            <span className="text-gray-900 font-medium text-sm">
              Introducing saya
            </span>
          </div>
        </Link>

        {/* Right side - No background with "Learn more" */}
        <Link
          to="/learn-more"
          className="flex items-center px-6 py-3 hover:bg-gray-50 transition-colors duration-200"
        >
          <span className="text-gray-700 font-medium text-sm">Learn more</span>
          <svg
            className="w-4 h-4 ml-1 text-gray-700"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 17L17 7M17 7H7M17 7V17"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
}
