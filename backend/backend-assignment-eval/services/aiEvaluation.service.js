// backend-assignment-eval/services/aiEvaluation.service.js
export const evaluateGithubRepo = async (githubLink) => {
  const score = Math.floor(Math.random() * 40) + 60;

  return {
    score,
    feedback: score > 80
      ? "Well-structured project with good practices."
      : "Project works but needs better structure and documentation."
  };
};
