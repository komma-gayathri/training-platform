// server.js
import express from "express";
import dotenv from "dotenv";
import cron from "node-cron";
import cors from "cors";




// -------------------- LOAD ENV --------------------
dotenv.config();

// -------------------- DATABASE --------------------
import connectDB from "./config/db.js";
connectDB();

// -------------------- CRON JOBS --------------------
import { dailyReminder } from "./backend-communication-report/jobs/dailyReminder.job.js";
cron.schedule("0 9 * * *", dailyReminder); // every day at 9 AM

// -------------------- APP --------------------
const app = express();
app.use(express.json());
app.use(cors()); 

// -------------------- ROUTES --------------------

// AUTH + HR + TIMETABLE
import authRoutes from "./backend-auth-hr/routes/auth.routes.js";
import hrRoutes from "./backend-auth-hr/routes/hr.routes.js";
import timetableRoutes from "./backend-auth-hr/routes/timetable.routes.js";

app.use("/api/auth", authRoutes);
app.use("/api/hr", hrRoutes);
app.use("/api/timetables", timetableRoutes);

// COURSES + VIDEOS + QUIZ
import courseRoutes from "./backend-course-ai/routes/course.routes.js";
app.use("/api/courses", courseRoutes);

// ASSIGNMENTS + AI EVALUATION
import assignmentRoutes from "./backend-assignment-eval/routes/assignment.routes.js";
app.use("/api/assignments", assignmentRoutes);

// QUERIES + REPORTS
import queryRoutes from "./backend-communication-report/routes/query.routes.js";
import reportRoutes from "./backend-communication-report/routes/report.routes.js";

app.use("/api/queries", queryRoutes);
app.use("/api/reports", reportRoutes);

// -------------------- SERVER --------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
