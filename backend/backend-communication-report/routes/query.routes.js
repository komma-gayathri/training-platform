import express from "express";
import { verifyToken } from "../../backend-auth-hr/middlewares/auth.middleware.js";
import { authorize } from "../../backend-auth-hr/middlewares/role.middleware.js";

import {
  askQuery,
  getQueries,
  answerQuery,
  updateAnswer,
  deleteAnswer
} from "../controllers/query.controller.js";

const router = express.Router();

// Intern asks a question
router.post("/", verifyToken, authorize("INTERN"), askQuery);

// Get all queries (HR/Trainer/Intern)
router.get("/", verifyToken, authorize("HR", "TRAINER", "INTERN"), getQueries);

// Trainer answers a query
router.post("/answer/:queryId", verifyToken, authorize("TRAINER"), answerQuery);

// Update an answer
router.put("/answer/:queryId/:answerId", verifyToken, authorize("TRAINER"), updateAnswer);

// Delete an answer
router.delete("/answer/:queryId/:answerId", verifyToken, authorize("TRAINER"), deleteAnswer);

export default router;
