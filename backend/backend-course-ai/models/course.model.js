import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  title: String,
  description: String,
  trainerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  videos: [
    {
      title: String,
      url: String,
      topic: String
    }
  ]
});

export default mongoose.model("Course", courseSchema);
