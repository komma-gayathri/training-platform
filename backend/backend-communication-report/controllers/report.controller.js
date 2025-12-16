import Assignment from "../../backend-assignment-eval/models/assignment.model.js";
import User from "../../backend-auth-hr/models/user.model.js";

export const getFinalReport = async (req, res) => {
  const interns = await User.find({ role: "INTERN" });

  let report = [];

  for (let intern of interns) {
    const assignments = await Assignment.find({
      "submissions.internId": intern._id
    });

    let totalScore = 0;
    let count = 0;

    assignments.forEach(a => {
      const sub = a.submissions.find(
        s => s.internId.toString() === intern._id.toString()
      );
      if (sub?.trainerScore) {
        totalScore += sub.trainerScore;
        count++;
      }
    });

    report.push({
      internName: intern.name,
      email: intern.email,
      avgScore: count ? totalScore / count : 0,
      status:
        count && totalScore / count >= 75
          ? "Recommended"
          : "Needs Review"
    });
  }

  res.json(report);
};
