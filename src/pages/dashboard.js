import React from "react";

function Dashboard() {
  const sections = [
    {
      title: "Trending Now",
      movies: [
        "https://picsum.photos/300/170?1",
        "https://picsum.photos/300/170?2",
        "https://picsum.photos/300/170?3",
        "https://picsum.photos/300/170?4",
        "https://picsum.photos/300/170?5",
      ],
    },
    {
      title: "Popular on Netflix",
      movies: [
        "https://picsum.photos/300/170?6",
        "https://picsum.photos/300/170?7",
        "https://picsum.photos/300/170?8",
        "https://picsum.photos/300/170?9",
        "https://picsum.photos/300/170?10",
      ],
    },
    {
      title: "Continue Watching",
      movies: [
        "https://picsum.photos/300/170?11",
        "https://picsum.photos/300/170?12",
        "https://picsum.photos/300/170?13",
        "https://picsum.photos/300/170?14",
        "https://picsum.photos/300/170?15",
      ],
    },
  ];

  return (
    <div className="bg-[#141414] min-h-screen text-white">
      {/* Navbar */}
      <nav className="bg-black fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black to-transparent">
        <div className="flex items-center justify-between px-4 md:px-10 py-4">
          <div className="flex items-center gap-8">
            <h1 className="text-red-600 text-3xl md:text-4xl font-bold">
              NETFLIX
            </h1>

            <ul className="hidden md:flex gap-6 text-sm">
              <li className="cursor-pointer hover:text-gray-300">Home</li>
              <li className="cursor-pointer hover:text-gray-300">TV Shows</li>
              <li className="cursor-pointer hover:text-gray-300">Movies</li>
              <li className="cursor-pointer hover:text-gray-300">My List</li>
            </ul>
          </div>

          <div className="flex items-center gap-4">
            <button className="text-xl">🔍</button>
            <button className="text-xl">🔔</button>

            <img
              src="./"
              alt="profile"
              className="w-8 h-8 rounded"
            />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="relative h-[80vh] md:h-screen bg-cover bg-center flex items-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1600&q=80)",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 max-w-2xl px-6 md:px-12">
          <h2 className="text-4xl md:text-7xl font-extrabold mb-4">
            STRANGER THINGS
          </h2>

          <p className="text-sm md:text-lg mb-6 leading-relaxed">
            A group of kids uncover supernatural mysteries, secret experiments,
            and a strange girl with extraordinary powers.
          </p>

          <div className="flex gap-4 flex-wrap">
            <button className="bg-white text-black px-8 py-3 rounded font-bold hover:bg-gray-300">
              ▶ Play
            </button>

            <button className="bg-gray-700/80 px-8 py-3 rounded font-bold hover:bg-gray-600">
              ℹ More Info
            </button>
          </div>
        </div>
      </section>

      {/* Dynamic Movie Sections */}
      <div className="space-y-10 pb-16">
        {sections.map((section, index) => (
          <div key={index} className="px-4 md:px-10">
            <h2 className="text-xl md:text-2xl font-bold mb-4">
              {section.title}
            </h2>

            <div className="flex gap-4 overflow-x-auto scrollbar-hide">
              {section.movies.map((movie, i) => (
                <div
                  key={i}
                  className="min-w-[180px] md:min-w-[280px] transition duration-300 hover:scale-110 cursor-pointer"
                >
                  <img
                    src={movie}
                    alt="movie"
                    className="rounded-lg w-full"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Top Picks Grid */}
      <div className="px-4 md:px-10 pb-16">
        <h2 className="text-xl md:text-2xl font-bold mb-4">
          Top Picks For You
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-lg hover:scale-105 transition duration-300 cursor-pointer"
            >
              <img
                src={`https://picsum.photos/400/250?random=${i}`}
                alt="movie"
                className="w-full"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 text-gray-400 px-6 md:px-10 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <p>FAQ</p>
          <p>Help Center</p>
          <p>Privacy</p>
          <p>Terms of Use</p>
          <p>Jobs</p>
          <p>Contact Us</p>
          <p>Cookie Preferences</p>
          <p>Legal Notices</p>
        </div>

        <p className="mt-8 text-xs">
          Netflix Clone © 2026
        </p>
      </footer>
    </div>
  );
}

export default Dashboard;
