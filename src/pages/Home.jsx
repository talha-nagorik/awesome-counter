import { useState, useEffect } from "react";
import { Link } from "react-router";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "An unknown error occurred";
        setError(message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen transition-all duration-500 flex flex-col items-center justify-center p-8 bg-gradient-to-br from-white via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-black">
        <div className="relative z-10 text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 dark:border-orange-400 mx-auto mb-8"></div>
          <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300">
            Loading users...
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
            Error Loading Users
          </h2>
          <p className="text-gray-600 dark:text-gray-400">{error}</p>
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

      {/* Header */}
      <div className="relative z-10 pt-20 pb-8 px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text mb-4 animate-pulse bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-orange-300 dark:to-yellow-200">
            👥 User Directory
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Discover our amazing community members
          </p>
          <div className="text-sm font-medium text-blue-600 dark:text-orange-200">
            Total Users:{" "}
            <span className="text-indigo-700 dark:text-yellow-300 font-bold">
              {users.length}
            </span>
          </div>
        </div>
      </div>

      {/* User Grid */}
      <div className="relative z-10 px-8 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {users.map((user) => (
              <Link
                key={user.id}
                to={`/user/${user.id}`}
                className="group backdrop-blur-lg rounded-2xl p-6 transition-all duration-300 bg-white/80 border border-blue-200/60 shadow-lg hover:shadow-xl dark:bg-gray-800/60 dark:border-orange-400/30 dark:shadow-2xl hover:scale-105 hover:bg-white/90 dark:hover:bg-gray-800/80 block"
              >
                {/* Avatar */}
                <div className="flex items-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 dark:from-orange-400 dark:to-yellow-300 flex items-center justify-center text-white font-bold text-xl mr-4 group-hover:scale-110 transition-transform duration-300">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-orange-300 transition-colors duration-300">
                      {user.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      @{user.username}
                    </p>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <span className="mr-2">📧</span>
                    <span className="truncate">{user.email}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <span className="mr-2">📱</span>
                    <span>{user.phone}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <span className="mr-2">🌐</span>
                    <span className="truncate">{user.website}</span>
                  </div>
                </div>

                {/* Company Info */}
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="text-sm">
                    <p className="font-medium text-gray-900 dark:text-white mb-1">
                      {user.company.name}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400 italic">
                      "{user.company.catchPhrase}"
                    </p>
                  </div>
                </div>

                {/* Location */}
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <span className="mr-2">📍</span>
                    <span>
                      {user.address.city}, {user.address.street}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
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
