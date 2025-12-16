import { connectDB } from "@/lib/db";
import Habit from "@/models/Habit";
import { NextResponse } from "next/server";

export async function DELETE(req, { params }) {
  try {
    await connectDB();
    await Habit.findByIdAndDelete(params.id);
    return new Response("Deleted", { status: 200 });
  } catch (err) {
    console.error("DELETE ERROR", err);
    return new Response("Failed", { status: 500 });
  }
}

export async function PUT(req, context) {
    try {
      const { id } = await context.params; // ✅ Must await
  
      await connectDB();
  
      const { title } = await req.json();
      if (!title) {
        return NextResponse.json({ message: "Title is required" }, { status: 400 });
      }
  
      const updatedHabit = await Habit.findByIdAndUpdate(
        id,
        { title },
        { new: true }
      );
  
      if (!updatedHabit) {
        return NextResponse.json({ message: "Habit not found" }, { status: 404 });
      }
  
      return NextResponse.json(updatedHabit);
    } catch (err) {
      console.error("UPDATE ERROR:", err);
      return NextResponse.json({ message: "Update failed" }, { status: 500 });
    }
  }
  