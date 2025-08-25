import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="min-h-screen transition-all duration-500 bg-gradient-to-br from-white via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-black">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-300 dark:bg-orange-600 rounded-full mix-blend-multiply filter blur-xl opacity-40 dark:opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-300 dark:bg-yellow-600 rounded-full mix-blend-multiply filter blur-xl opacity-40 dark:opacity-30 animate-pulse"></div>
        <div className="absolute top-40 left-40 w-60 h-60 bg-purple-300 dark:bg-red-600 rounded-full mix-blend-multiply filter blur-xl opacity-40 dark:opacity-30 animate-pulse"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-8">
        <div className="text-center max-w-2xl mx-auto">
          {/* 404 Number */}
          <div className="mb-8">
            <h1 className="text-8xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-orange-300 dark:to-yellow-200 animate-pulse">
              404
            </h1>
          </div>

          {/* Floating Elements Animation */}
          <div className="relative mb-12">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 dark:from-orange-400 dark:to-yellow-300 opacity-20 animate-ping"></div>
            </div>
            <div className="relative z-10">
              <div className="text-6xl mb-4 animate-bounce">🚀</div>
            </div>
          </div>

          {/* Error Message */}
          <div className="backdrop-blur-lg rounded-3xl p-8 md:p-12 transition-all duration-500 bg-white/80 border border-blue-200/60 shadow-xl dark:bg-gray-800/60 dark:border-orange-400/30 dark:shadow-2xl mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Oops! Page Not Found
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              The page you're looking for seems to have drifted off into space.
              Don't worry, we'll help you get back on track!
            </p>

            {/* Error Code Display */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-sm font-medium mb-6">
              <span className="mr-2">⚠️</span>
              Error 404 - Page Not Found
            </div>

            {/* Helpful Suggestions */}
            <div className="text-left space-y-3 mb-8">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Here are some things you can try:
              </h3>
              <div className="space-y-2 text-gray-600 dark:text-gray-300">
                <div className="flex items-center">
                  <span className="mr-3 text-blue-500 dark:text-orange-400">
                    •
                  </span>
                  <span>Check the URL for any typos</span>
                </div>
                <div className="flex items-center">
                  <span className="mr-3 text-blue-500 dark:text-orange-400">
                    •
                  </span>
                  <span>Go back to the previous page</span>
                </div>
                <div className="flex items-center">
                  <span className="mr-3 text-blue-500 dark:text-orange-400">
                    •
                  </span>
                  <span>Visit our homepage to start fresh</span>
                </div>
                <div className="flex items-center">
                  <span className="mr-3 text-blue-500 dark:text-orange-400">
                    •
                  </span>
                  <span>Contact support if the problem persists</span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="inline-flex items-center px-8 py-4 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              <span className="mr-2">🏠</span>
              Go Home
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center px-8 py-4 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              <span className="mr-2">ℹ️</span>
              About Us
            </Link>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center px-8 py-4 rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              <span className="mr-2">←</span>
              Go Back
            </button>
          </div>

          {/* Fun Facts Section */}
          <div className="mt-12 backdrop-blur-lg rounded-2xl p-6 transition-all duration-500 bg-white/60 border border-blue-200/40 shadow-lg dark:bg-gray-800/40 dark:border-orange-400/20">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
              💡 Did you know?
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              The 404 error was first introduced by Tim Berners-Lee in 1990.
              It's named after room 404 at CERN where the original web servers
              were located!
            </p>
          </div>

          {/* Footer */}
          <div className="mt-8 text-sm font-medium tracking-wide transition-colors duration-500 text-blue-600 dark:text-orange-200">
            🚀 Built with{" "}
            <span className="text-indigo-700 dark:text-yellow-300">
              React + Vite + Tailwind CSS
            </span>
          </div>
        </div>
      </div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-500 dark:bg-orange-400 rounded-full animate-ping"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-indigo-500 dark:bg-yellow-400 rounded-full animate-ping animation-delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-purple-500 dark:bg-red-400 rounded-full animate-ping animation-delay-2000"></div>
        <div className="absolute top-1/2 right-1/3 w-1 h-1 bg-green-500 dark:bg-blue-400 rounded-full animate-ping animation-delay-3000"></div>
      </div>
    </div>
  );
}
