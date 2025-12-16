import Query from "../models/query.model.js";

// -------------------- Ask a query (intern) --------------------
export const askQuery = async (req, res) => {
  const { question } = req.body;

  try {
    const query = new Query({
      question,
      askedBy: req.user._id,
      answers: []
    });

    await query.save();
    res.status(201).json({ message: "Query submitted successfully", query });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// -------------------- Answer a query (trainer/HR) --------------------
export const answerQuery = async (req, res) => {
  const { queryId } = req.params;
  const { answer } = req.body;

  try {
    const query = await Query.findById(queryId);
    if (!query) return res.status(404).json({ message: "Query not found" });

    query.answers.push({
      answeredBy: req.user._id,
      answer
    });

    await query.save();
    res.json({ message: "Answer submitted successfully", query });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// -------------------- Get all queries (HR/Trainer/Intern) --------------------
export const getQueries = async (req, res) => {
  try {
    const queries = await Query.find()
      .populate("askedBy", "name email")
      .populate("answers.answeredBy", "name email");
    res.json(queries);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
// -------------------- Delete an answer (HR/Trainer) --------------------
export const deleteAnswer = async (req, res) => {
  const { queryId, answerId } = req.params;

  try {
    const query = await Query.findById(queryId);
    if (!query) return res.status(404).json({ message: "Query not found" });

    // Filter out the answer to be deleted
    query.answers = query.answers.filter(
      (ans) => ans._id.toString() !== answerId
    );

    await query.save();
    res.json({ message: "Answer deleted successfully", query });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// -------------------- Update an answer (HR/Trainer) --------------------
export const updateAnswer = async (req, res) => {
  const { queryId, answerId } = req.params;
  const { updatedAnswer } = req.body;

  try {
    const query = await Query.findById(queryId);
    if (!query) return res.status(404).json({ message: "Query not found" });

    const answer = query.answers.id(answerId);
    if (!answer) return res.status(404).json({ message: "Answer not found" });

    answer.text = updatedAnswer;
    answer.updatedAt = new Date();

    await query.save();
    res.json({ message: "Answer updated successfully", query });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
