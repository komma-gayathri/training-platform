import Assignment from "../models/assignment.model.js";

// Trainer grades an assignment (AI or manual)
export const gradeAssignment = async (req, res) => {
  const { assignmentId, submissionId } = req.params;
  const { trainerScore, trainerRemarks } = req.body;

  try {
    const assignment = await Assignment.findById(assignmentId);
    if (!assignment) return res.status(404).json({ message: "Assignment not found" });

    const submission = assignment.submissions.id(submissionId);
    if (!submission) return res.status(404).json({ message: "Submission not found" });

    submission.trainerScore = trainerScore;
    submission.trainerRemarks = trainerRemarks;

    await assignment.save();

    res.json({ message: "Trainer evaluation saved", submission });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
