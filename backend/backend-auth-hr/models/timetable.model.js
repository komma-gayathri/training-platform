import mongoose from "mongoose";

const timetableSchema = new mongoose.Schema({
  batchId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Batch",
    required: true
  },
  day: String,
  time: String,
  topic: String,
  trainerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
});

export default mongoose.model("Timetable", timetableSchema);
