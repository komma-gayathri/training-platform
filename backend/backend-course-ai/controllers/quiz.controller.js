import Quiz from "../models/quiz.model.js";
import { generateQuizAI, evaluateQuizAI } from "../services/ai.service.js";

// Generate quiz (Trainer)
export const generateQuiz = async (req, res) => {
  const { courseId, topic } = req.body;

  const questions = generateQuizAI(topic);

  const quiz = await Quiz.create({
    courseId,
    topic,
    questions
  });

  res.status(201).json(quiz);
};

// Attempt quiz (Intern)
export const submitQuiz = async (req, res) => {
  const { quizId, answers } = req.body;

  const quiz = await Quiz.findById(quizId);
  const result = evaluateQuizAI(quiz.questions, answers);

  res.json({
    message: "Quiz evaluated",
    result
  });
};
