import express from "express";
import {
  createTimetable,
  updateTimetable,
  deleteTimetable,
  getTimetableByBatch
} from "../controllers/timetable.controller.js";

import { verifyToken } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/role.middleware.js";

const router = express.Router();

/* HR ONLY */
router.post(
  "/timetable",
  verifyToken,
  authorize("HR"),
  createTimetable
);

router.put(
  "/timetable/:id",
  verifyToken,
  authorize("HR"),
  updateTimetable
);

router.delete(
  "/timetable/:id",
  verifyToken,
  authorize("HR"),
  deleteTimetable
);

/* HR + TRAINER + INTERN */
router.get(
  "/timetable/:batchId",
  verifyToken,
  authorize("HR", "TRAINER", "INTERN"),
  getTimetableByBatch
);

export default router;
