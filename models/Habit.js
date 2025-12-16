import mongoose from "mongoose";

const HabitSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.models.Habit ||
  mongoose.model("Habit", HabitSchema);
