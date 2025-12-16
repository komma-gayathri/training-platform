export const generateQuizAI = (topic) => {
  return [
    {
      question: `What is ${topic}?`,
      options: ["Option A", "Option B", "Option C", "Option D"],
      correctAnswer: "Option A"
    },
    {
      question: `Why is ${topic} important?`,
      options: ["Reason 1", "Reason 2", "Reason 3", "Reason 4"],
      correctAnswer: "Reason 1"
    }
  ];
};

export const evaluateQuizAI = (questions, answers) => {
  let score = 0;
  questions.forEach((q, index) => {
    if (q.correctAnswer === answers[index]) {
      score += 1;
    }
  });
  return {
    score,
    total: questions.length
  };
};

