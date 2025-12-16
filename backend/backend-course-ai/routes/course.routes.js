import express from "express";
import { verifyToken } from "../../backend-auth-hr/middlewares/auth.middleware.js";
import { authorize } from "../../backend-auth-hr/middlewares/role.middleware.js";

import {
  createCourse,
  addVideo,
  getCourses
} from "../controllers/course.controller.js";

import {
  generateQuiz,
  submitQuiz
} from "../controllers/quiz.controller.js";

const router = express.Router();

/* TRAINER */
router.post(
  "/",
  verifyToken,
  authorize("TRAINER"),
  createCourse
);

router.post(
  "/:courseId/video",
  verifyToken,
  authorize("TRAINER"),
  addVideo
);

router.post(
  "/quiz/generate",
  verifyToken,
  authorize("TRAINER"),
  generateQuiz
);

/* INTERN */
router.post(
  "/quiz/submit",
  verifyToken,
  authorize("INTERN"),
  submitQuiz
);

/* ALL */
router.get(
  "/",
  verifyToken,
  authorize("HR", "TRAINER", "INTERN"),
  getCourses
);

export default router;
