import express from "express";
import { getTimetables } from "../controllers/timetable.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/", verifyToken, getTimetables); // GET /api/timetables

export default router;
