import { connectDB } from "@/lib/db";
import Habit from "@/models/Habit";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function GET(req) {
  try {
    await connectDB();
    const session = await getServerSession(authOptions);
    if (!session) return new Response("Unauthorized", { status: 401 });

    const habits = await Habit.find({ user: session.user.id });
    return new Response(JSON.stringify(habits), { status: 200 });
  } catch (err) {
    return new Response("Failed to fetch habits", { status: 500 });
  }
}

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return new Response("Unauthorized", { status: 401 });

    const body = await req.json();
    const { title } = body;
    if (!title) return new Response("Title is required", { status: 400 });

    await connectDB();
    const newHabit = new Habit({ title, user: session.user.id });
    await newHabit.save();

    return new Response(JSON.stringify(newHabit), { status: 201 });
  } catch (err) {
    return new Response("Failed to create habit", { status: 500 });
  }
}
