import mongoose from "mongoose";
import dotenv from "dotenv";

import User from "../backend-auth-hr/models/user.model.js";
import Batch from "../backend-auth-hr/models/batch.model.js";
import Timetable from "../backend-auth-hr/models/timetable.model.js";
import Course from "../backend-course-ai/models/course.model.js";
import Assignment from "../backend-assignment-eval/models/assignment.model.js";
import Query from "../backend-communication-report/models/query.model.js";

dotenv.config();
await mongoose.connect(process.env.MONGO_URI);

console.log("🌱 Seeding database...");

// -------------------- CLEAR OLD DATA --------------------
await Promise.all([
  User.deleteMany(),
  Batch.deleteMany(),
  Timetable.deleteMany(),
  Course.deleteMany(),
  Assignment.deleteMany(),
  Query.deleteMany()
]);

// -------------------- CREATE HRs (2) --------------------
const hr1 = await User.create({
  name: "HR One",
  email: "hr1@company.com",
  password: "password",
  role: "HR"
});

const hr2 = await User.create({
  name: "HR Two",
  email: "hr2@company.com",
  password: "password",
  role: "HR"
});

// -------------------- CREATE TRAINERS (8) --------------------
const trainerDocs = [];
for (let i = 1; i <= 8; i++) {
  const trainer = await User.create({
    name: `Trainer ${i}`,
    email: `trainer${i}@company.com`,
    password: "password",
    role: "TRAINER"
  });
  trainerDocs.push(trainer);
}

// -------------------- CREATE INTERNS (25) --------------------
const internDocs = [];
for (let i = 1; i <= 25; i++) {
  const intern = await User.create({
    name: `Intern ${i}`,
    email: `intern${i}@company.com`,
    password: "password",
    role: "INTERN"
  });
  internDocs.push(intern);
}

// -------------------- CREATE BATCH --------------------
const batch = await Batch.create({
  batchName: "Intern Batch 2025",
  startDate: new Date(),
  endDate: new Date(new Date().setMonth(new Date().getMonth() + 3)),
  interns: internDocs.map(i => i._id),
  trainers: trainerDocs.map(t => t._id)
});

// Assign batch to interns
for (const intern of internDocs) {
  intern.batchId = batch._id;
  await intern.save();
}

// -------------------- CREATE TIMETABLE --------------------
const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const topics = ["HTML & CSS", "JavaScript", "Node.js", "MongoDB", "Express.js"];

const timetable = days.map((day, index) => ({
  batchId: batch._id,
  day,
  time: "10:00 AM - 12:00 PM",
  topic: topics[index],
  trainerId: trainerDocs[index % trainerDocs.length]._id
}));

await Timetable.insertMany(timetable);

// -------------------- CREATE COURSES --------------------
const courseDocs = await Course.insertMany(
  topics.map((topic, index) => ({
    title: topic,
    description: `${topic} complete course`,
    trainerId: trainerDocs[index % trainerDocs.length]._id,
    videos: [
      { title: `${topic} Part 1`, url: "video-link-1" },
      { title: `${topic} Part 2`, url: "video-link-2" }
    ]
  }))
);

// -------------------- CREATE ASSIGNMENTS (4 WEEKS) --------------------
const assignments = [];
for (let week = 1; week <= 4; week++) {
  assignments.push({
    title: `Week ${week} Project`,
    week,
    batchId: batch._id,
    submissions: []
  });
}
await Assignment.insertMany(assignments);

// -------------------- CREATE QUERIES --------------------
const queries = [];
for (let i = 0; i < 10; i++) {
  queries.push({
    question: `Doubt ${i + 1}: Explain concept`,
    askedBy: internDocs[i]._id,
    answers: []
  });
}
await Query.insertMany(queries);

// -------------------- DONE --------------------
console.log("✅ DATABASE FULLY POPULATED");
console.log(`
HRs: 2
Trainers: ${trainerDocs.length}
Interns: ${internDocs.length}
Courses: ${courseDocs.length}
Assignments: ${assignments.length}
Queries: ${queries.length}
`);

process.exit();
