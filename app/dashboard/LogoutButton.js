"use client";

import { signOut } from "next-auth/react";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#0B0F1A] text-white px-6 py-10">

      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between max-w-6xl mx-auto mb-14 gap-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold">
          Dashboard
        </h1>

        <button
          onClick={() => signOut({ callbackUrl: "/auth/login" })}
          className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-400 to-yellow-400 text-black font-bold hover:scale-105 transition"
        >
          Logout
        </button>
      </div>

      {/* Cards Section */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Card 1 */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:-translate-y-1 transition">
          <h3 className="text-xl font-bold mb-4 text-yellow-300">
            Today’s Habits
          </h3>
          <p className="text-white/70">
            View and complete your habits scheduled for today.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:-translate-y-1 transition">
          <h3 className="text-xl font-bold mb-4 text-pink-300">
            Weekly Progress
          </h3>
          <p className="text-white/70">
            Analyze how consistent you’ve been this week.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:-translate-y-1 transition">
          <h3 className="text-xl font-bold mb-4 text-purple-300">
            Motivation
          </h3>
          <p className="text-white/70">
            Stay inspired with daily quotes and reminders.
          </p>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="max-w-6xl mx-auto mt-20 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-white/10 rounded-3xl p-10 text-center backdrop-blur-xl">
        <h2 className="text-2xl sm:text-3xl font-bold mb-4">
          Keep going, consistency builds success 🚀
        </h2>
        <p className="text-white/70 max-w-2xl mx-auto">
          Small daily improvements lead to massive long-term results.
        </p>
      </div>

    </div>
  );
}
