export default function LoadingFallback() {
  return (
    <div className="min-h-screen transition-all duration-500 flex flex-col items-center justify-center p-8 bg-gradient-to-br from-white via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-black">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-300 dark:bg-orange-600 rounded-full mix-blend-multiply filter blur-xl opacity-40 dark:opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-300 dark:bg-yellow-600 rounded-full mix-blend-multiply filter blur-xl opacity-40 dark:opacity-30 animate-pulse"></div>
        <div className="absolute top-40 left-40 w-60 h-60 bg-purple-300 dark:bg-red-600 rounded-full mix-blend-multiply filter blur-xl opacity-40 dark:opacity-30 animate-pulse"></div>
      </div>

      <div className="relative z-10 text-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 dark:border-orange-400 mx-auto mb-8"></div>
        <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
          Loading...
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Please wait while we prepare your experience
        </p>
      </div>
    </div>
  );
}
