"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 flex flex-col items-center justify-start px-6 pt-24 text-white font-sans">

      {/* Hero Section */}
      <div className="text-center max-w-4xl">
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold mb-6 leading-tight">
          Transform Your Habits, <span className="text-yellow-400">Transform Your Life</span>
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl mb-12 text-white/90">
          Track, improve, and achieve your daily habits with style, simplicity, and motivation.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link
            href="/auth/signup"
            className="px-12 py-4 bg-yellow-400 text-indigo-900 font-bold rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
          >
            Sign Up
          </Link>
          <Link
            href="/auth/login"
            className="px-12 py-4 bg-white text-indigo-900 font-bold rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
          >
            Login
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-12 text-center max-w-6xl px-2">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-10 shadow-lg hover:scale-105 transition-transform duration-300">
          <h3 className="text-3xl font-bold mb-4 text-yellow-300">Track Daily</h3>
          <p className="text-lg text-white/90">
            Keep a clear record of your daily habits and routines.
          </p>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-10 shadow-lg hover:scale-105 transition-transform duration-300">
          <h3 className="text-3xl font-bold mb-4 text-pink-300">Analyze Progress</h3>
          <p className="text-lg text-white/90">
            Visual charts help you understand your growth clearly.
          </p>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-10 shadow-lg hover:scale-105 transition-transform duration-300">
          <h3 className="text-3xl font-bold mb-4 text-purple-300">Stay Motivated</h3>
          <p className="text-lg text-white/90">
            Set goals, get reminders, and stay consistent every day.
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-32 text-white/60 text-sm mb-12">
        &copy; 2025 Habit Tracker. All rights reserved.
      </footer>
    </div>
  );
}
