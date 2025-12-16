import Course from "../models/course.model.js";

// -------------------- Create a new course --------------------
export const createCourse = async (req, res) => {
  const { title, description } = req.body;

  try {
    const course = new Course({
      title,
      description,
      trainerId: req.user._id, // Trainer creating the course
      videos: []               // Initially empty
    });

    await course.save();
    res.status(201).json({ message: "Course created successfully", course });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// -------------------- Add videos to a course --------------------
export const addVideo = async (req, res) => {
  const { courseId } = req.params;
  const { videos } = req.body; // Array of { title, url }

  try {
    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });

    // Append new videos
    course.videos.push(...videos);

    await course.save();
    res.json({ message: "Videos added successfully", course });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// -------------------- Get all courses --------------------
export const getCourses = async (req, res) => {
  try {
    const courses = await Course.find().populate("trainerId", "name email");
    res.json(courses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
