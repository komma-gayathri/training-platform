import mongoose from "mongoose";

const answerSchema = new mongoose.Schema({
  answer: { type: String, required: true },
  answeredBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  date: { type: Date, default: Date.now },
});

const querySchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    askedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    answers: [answerSchema],
    status: { type: String, enum: ["OPEN", "CLOSED"], default: "OPEN" },
  },
  { timestamps: true }
);

const Query = mongoose.model("Query", querySchema);

export default Query;
