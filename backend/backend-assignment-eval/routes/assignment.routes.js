import express from "express";
import { verifyToken } from "../../backend-auth-hr/middlewares/auth.middleware.js";
import { authorize } from "../../backend-auth-hr/middlewares/role.middleware.js";
import { gradeAssignment } from "../controllers/assignment.controller.js";

const router = express.Router();

/* Trainer grades assignment */
router.put(
  "/:assignmentId/submission/:submissionId/grade",
  verifyToken,
  authorize("TRAINER"),
  gradeAssignment
);

export default router;
