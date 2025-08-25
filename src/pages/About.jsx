export default function About() {
  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      avatar: "S",
      bio: "Passionate about creating innovative solutions that make a difference.",
      email: "sarah@company.com",
    },
    {
      name: "Michael Chen",
      role: "CTO",
      avatar: "M",
      bio: "Tech enthusiast with 10+ years of experience in software development.",
      email: "michael@company.com",
    },
    {
      name: "Emily Rodriguez",
      role: "Head of Design",
      avatar: "E",
      bio: "Creative designer focused on user-centered experiences and beautiful interfaces.",
      email: "emily@company.com",
    },
    {
      name: "David Kim",
      role: "Lead Developer",
      avatar: "D",
      bio: "Full-stack developer with expertise in React, Node.js, and cloud technologies.",
      email: "david@company.com",
    },
  ];

  const stats = [
    { number: "500+", label: "Happy Clients" },
    { number: "50+", label: "Projects Completed" },
    { number: "24/7", label: "Support Available" },
    { number: "99%", label: "Client Satisfaction" },
  ];

  return (
    <div className="min-h-screen transition-all duration-500 bg-gradient-to-br from-white via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-black">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-300 dark:bg-orange-600 rounded-full mix-blend-multiply filter blur-xl opacity-40 dark:opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-300 dark:bg-yellow-600 rounded-full mix-blend-multiply filter blur-xl opacity-40 dark:opacity-30 animate-pulse"></div>
        <div className="absolute top-40 left-40 w-60 h-60 bg-purple-300 dark:bg-red-600 rounded-full mix-blend-multiply filter blur-xl opacity-40 dark:opacity-30 animate-pulse"></div>
      </div>

      {/* Header Section */}
      <div className="relative z-10 pt-20 pb-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text mb-6 animate-pulse bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-orange-300 dark:to-yellow-200">
            🚀 About Us
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
            We're a passionate team dedicated to creating innovative solutions
            that empower businesses and individuals to achieve their goals.
          </p>
          <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold shadow-lg">
            <span className="mr-2">⭐</span>
            Trusted by 500+ companies worldwide
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="relative z-10 px-8 pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="backdrop-blur-lg rounded-3xl p-8 md:p-12 transition-all duration-500 bg-white/80 border border-blue-200/60 shadow-xl dark:bg-gray-800/60 dark:border-orange-400/30 dark:shadow-2xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                  Our Mission
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                  To revolutionize the way people interact with technology by
                  creating intuitive, powerful, and beautiful applications that
                  solve real-world problems.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center mr-4">
                      <span className="text-white font-bold">✓</span>
                    </div>
                    <span className="text-gray-700 dark:text-gray-300">
                      Innovation at the core
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center mr-4">
                      <span className="text-white font-bold">✓</span>
                    </div>
                    <span className="text-gray-700 dark:text-gray-300">
                      User-centered design
                    </span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center mr-4">
                      <span className="text-white font-bold">✓</span>
                    </div>
                    <span className="text-gray-700 dark:text-gray-300">
                      Quality and reliability
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <div className="w-64 h-64 mx-auto rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 dark:from-orange-400 dark:to-yellow-300 flex items-center justify-center">
                  <span className="text-8xl">🎯</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="relative z-10 px-8 pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="backdrop-blur-lg rounded-2xl p-6 text-center transition-all duration-300 bg-white/80 border border-blue-200/60 shadow-lg hover:shadow-xl dark:bg-gray-800/60 dark:border-orange-400/30 dark:shadow-2xl hover:scale-105"
              >
                <div className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-orange-300 dark:to-yellow-200 mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="relative z-10 px-8 pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              The brilliant minds behind our success
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="group backdrop-blur-lg rounded-2xl p-6 transition-all duration-300 bg-white/80 border border-blue-200/60 shadow-lg hover:shadow-xl dark:bg-gray-800/60 dark:border-orange-400/30 dark:shadow-2xl hover:scale-105 hover:bg-white/90 dark:hover:bg-gray-800/80"
              >
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 dark:from-orange-400 dark:to-yellow-300 flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    {member.avatar}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    {member.name}
                  </h3>
                  <p className="text-sm text-blue-600 dark:text-orange-400 font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                    {member.bio}
                  </p>
                  <div className="flex items-center justify-center text-sm text-gray-500 dark:text-gray-400">
                    <span className="mr-1">📧</span>
                    <span className="truncate">{member.email}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="relative z-10 px-8 pb-16">
        <div className="max-w-4xl mx-auto">
          <div className="backdrop-blur-lg rounded-3xl p-8 md:p-12 transition-all duration-500 bg-white/80 border border-blue-200/60 shadow-xl dark:bg-gray-800/60 dark:border-orange-400/30 dark:shadow-2xl">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Get In Touch
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Ready to start your next project? Let's talk!
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 dark:from-orange-400 dark:to-yellow-300 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📧</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Email Us
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  hello@company.com
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 dark:from-orange-400 dark:to-yellow-300 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📱</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Call Us
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  +1 (555) 123-4567
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 dark:from-orange-400 dark:to-yellow-300 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📍</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Visit Us
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  123 Innovation St, Tech City, TC 12345
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 text-center pb-8">
        <div className="text-sm font-medium tracking-wide transition-colors duration-500 text-blue-600 dark:text-orange-200">
          🚀 Built with{" "}
          <span className="text-indigo-700 dark:text-yellow-300">
            React + Vite + Tailwind CSS
          </span>
        </div>
      </div>
    </div>
  );
}
