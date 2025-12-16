"use client";

import { useEffect, useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function DashboardPage() {
  const { data: session } = useSession();
  const [habits, setHabits] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  useEffect(() => {
    fetch("/api/habits")
      .then(res => res.json())
      .then(data => setHabits(Array.isArray(data) ? data : []));
  }, []);

  const addHabit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/habits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    const data = await res.json();
    setHabits(p => [...p, data]);
    setTitle("");
  };

  const deleteHabit = async (id) => {
    await fetch(`/api/habits/${id}`, { method: "DELETE" });
    setHabits(p => p.filter(h => h._id !== id));
  };

  const updateHabit = async (id) => {
    const res = await fetch(`/api/habits/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editTitle }),
    });
    const data = await res.json();
    setHabits(p => p.map(h => h._id === id ? data : h));
    setEditId(null);
  };

  const chartData = {
    labels: habits.map(h => h.title),
    datasets: [
      {
        label: "Habits",
        data: habits.map(() => 1),
        backgroundColor: "#4F46E5",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-900 px-4 sm:px-10 py-8 text-white">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
        <h1 className="text-3xl font-bold">
          Welcome, <span className="text-indigo-400">{session?.user?.name}</span>
        </h1>
        <button
          onClick={() => signOut({ callbackUrl: "/auth/login" })}
          className="bg-red-600 px-6 py-2 rounded-lg font-semibold"
        >
          Logout
        </button>
      </div>

      {/* ADD HABIT */}
      <div className="bg-white rounded-xl p-6 mb-8 text-black">
        <h2 className="text-xl font-bold mb-4 text-indigo-600">
          Add New Habit
        </h2>
        <form onSubmit={addHabit} className="flex flex-col sm:flex-row gap-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter habit"
            className="flex-1 px-4 py-3 border rounded-lg"
            required
          />
          <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-bold">
            Add
          </button>
        </form>
      </div>

      {/* HABITS */}
      <div className="bg-white rounded-xl p-6 mb-8 text-black">
        <h2 className="text-xl font-bold mb-4 text-indigo-600">
          Your Habits
        </h2>

        <ul className="space-y-3">
          {habits.map(habit => (
            <li
              key={habit._id}
              className="border rounded-lg p-4 flex flex-col sm:flex-row justify-between gap-3"
            >
              {editId === habit._id ? (
                <>
                  <input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="flex-1 px-3 py-2 border rounded"
                  />
                  <button
                    onClick={() => updateHabit(habit._id)}
                    className="bg-green-600 text-white px-4 py-2 rounded"
                  >
                    Save
                  </button>
                </>
              ) : (
                <>
                  <span className="text-lg font-semibold">{habit.title}</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditId(habit._id);
                        setEditTitle(habit.title);
                      }}
                      className="bg-blue-600 text-white px-4 py-2 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteHabit(habit._id)}
                      className="bg-red-600 text-white px-4 py-2 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* CHART */}
      <div className="bg-white rounded-xl p-6 text-black">
        <h2 className="text-xl font-bold mb-4 text-indigo-600">
          Habits Overview
        </h2>
        <Bar data={chartData} />
      </div>

    </div>
  );
}
