// backend-assignment-eval/models/assignment.model.js
import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema({
  internId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  githubLink: String,
  aiScore: Number,
  aiFeedback: String,
  trainerScore: Number,
  trainerRemarks: String,
  submittedAt: {
    type: Date,
    default: Date.now
  }
});

const assignmentSchema = new mongoose.Schema({
  title: String,
  week: Number,
  batchId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Batch"
  },
  submissions: [submissionSchema]
});

export default mongoose.model("Assignment", assignmentSchema);
