import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";

export default function User() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${id}`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch user");
        }
        const data = await response.json();
        setUser(data);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "An unknown error occurred";
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen transition-all duration-500 flex flex-col items-center justify-center p-8 bg-gradient-to-br from-white via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-black">
        <div className="relative z-10 text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 dark:border-orange-400 mx-auto mb-8"></div>
          <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300">
            Loading user details...
          </h2>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen transition-all duration-500 flex flex-col items-center justify-center p-8 bg-gradient-to-br from-white via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-black">
        <div className="relative z-10 text-center">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-semibold text-red-600 dark:text-red-400 mb-2">
            Error Loading User
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">{error}</p>
          <Link
            to="/"
            className="inline-flex items-center px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            <span className="mr-2">←</span>
            Back to Users
          </Link>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen transition-all duration-500 flex flex-col items-center justify-center p-8 bg-gradient-to-br from-white via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-black">
        <div className="relative z-10 text-center">
          <div className="text-6xl mb-4">👤</div>
          <h2 className="text-2xl font-semibold text-gray-600 dark:text-gray-400 mb-2">
            User Not Found
          </h2>
          <p className="text-gray-500 dark:text-gray-500 mb-6">
            The user you're looking for doesn't exist.
          </p>
          <Link
            to="/"
            className="inline-flex items-center px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            <span className="mr-2">←</span>
            Back to Users
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen transition-all duration-500 bg-gradient-to-br from-white via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-black">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-300 dark:bg-orange-600 rounded-full mix-blend-multiply filter blur-xl opacity-40 dark:opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-300 dark:bg-yellow-600 rounded-full mix-blend-multiply filter blur-xl opacity-40 dark:opacity-30 animate-pulse"></div>
        <div className="absolute top-40 left-40 w-60 h-60 bg-purple-300 dark:bg-red-600 rounded-full mix-blend-multiply filter blur-xl opacity-40 dark:opacity-30 animate-pulse"></div>
      </div>

      {/* Header Section */}
      <div className="relative z-10 pt-20 pb-8 px-8">
        <div className="max-w-6xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center text-blue-600 dark:text-orange-400 hover:text-blue-700 dark:hover:text-orange-300 font-medium mb-8 transition-colors duration-200"
          >
            <span className="mr-2">←</span>
            Back to Users
          </Link>

          <div className="backdrop-blur-lg rounded-3xl p-8 md:p-12 transition-all duration-500 bg-white/80 border border-blue-200/60 shadow-xl dark:bg-gray-800/60 dark:border-orange-400/30 dark:shadow-2xl">
            {/* User Header */}
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-12">
              <div className="w-32 h-32 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 dark:from-orange-400 dark:to-yellow-300 flex items-center justify-center text-white font-bold text-4xl shadow-lg">
                {user.name.charAt(0)}
              </div>
              <div className="text-center md:text-left">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                  {user.name}
                </h1>
                <p className="text-xl text-blue-600 dark:text-orange-400 font-medium mb-2">
                  @{user.username}
                </p>
                <p className="text-lg text-gray-600 dark:text-gray-300">
                  User ID: {user.id}
                </p>
              </div>
            </div>

            {/* User Details Grid */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Information */}
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                  <span className="mr-3">📞</span>
                  Contact Information
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center p-4 rounded-xl bg-blue-50 dark:bg-gray-700/50">
                    <span className="text-2xl mr-4">📧</span>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        Email
                      </p>
                      <p className="text-gray-600 dark:text-gray-300">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center p-4 rounded-xl bg-blue-50 dark:bg-gray-700/50">
                    <span className="text-2xl mr-4">📱</span>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        Phone
                      </p>
                      <p className="text-gray-600 dark:text-gray-300">
                        {user.phone}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center p-4 rounded-xl bg-blue-50 dark:bg-gray-700/50">
                    <span className="text-2xl mr-4">🌐</span>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        Website
                      </p>
                      <p className="text-gray-600 dark:text-gray-300">
                        {user.website}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Company Information */}
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                  <span className="mr-3">🏢</span>
                  Company Details
                </h2>
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-green-50 dark:bg-gray-700/50">
                    <p className="font-medium text-gray-900 dark:text-white mb-2">
                      Company Name
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      {user.company.name}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-green-50 dark:bg-gray-700/50">
                    <p className="font-medium text-gray-900 dark:text-white mb-2">
                      Catch Phrase
                    </p>
                    <p className="text-gray-600 dark:text-gray-300 italic">
                      "{user.company.catchPhrase}"
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-green-50 dark:bg-gray-700/50">
                    <p className="font-medium text-gray-900 dark:text-white mb-2">
                      Business Strategy
                    </p>
                    <p className="text-gray-600 dark:text-gray-300">
                      {user.company.bs}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Address Information */}
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                <span className="mr-3">📍</span>
                Address Information
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl bg-purple-50 dark:bg-gray-700/50">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                    Street Address
                  </h3>
                  <div className="space-y-2 text-gray-600 dark:text-gray-300">
                    <p>{user.address.street}</p>
                    <p>{user.address.suite}</p>
                    <p>
                      {user.address.city}, {user.address.zipcode}
                    </p>
                  </div>
                </div>
                <div className="p-6 rounded-xl bg-purple-50 dark:bg-gray-700/50">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                    Geographic Details
                  </h3>
                  <div className="space-y-2 text-gray-600 dark:text-gray-300">
                    <p>
                      <strong>Latitude:</strong> {user.address.geo.lat}
                    </p>
                    <p>
                      <strong>Longitude:</strong> {user.address.geo.lng}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
                <span className="mr-2">📧</span>
                Send Message
              </button>
              <button className="px-8 py-3 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
                <span className="mr-2">📱</span>
                Call User
              </button>
              <button className="px-8 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
                <span className="mr-2">⭐</span>
                Add to Favorites
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 text-center pb-8">
        <div className="text-sm font-medium tracking-wide transition-colors duration-500 text-blue-600 dark:text-orange-200">
          🚀 Powered by{" "}
          <span className="text-indigo-700 dark:text-yellow-300">
            JSONPlaceholder API
          </span>
        </div>
      </div>
    </div>
  );
}
