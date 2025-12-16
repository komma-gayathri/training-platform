// backend-auth-hr/controllers/timetable.controller.js
import Timetable from "../models/timetable.model.js";
import Batch from "../models/batch.model.js"; // make sure the path is correct


// CREATE timetable (HR only)
export const createTimetable = async (req, res) => {
  try {
    const { batchId, day, time, topic, trainerId } = req.body;
    const timetable = await Timetable.create({ batchId, day, time, topic, trainerId });
    res.status(201).json(timetable);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE timetable (HR only)
export const updateTimetable = async (req, res) => {
  try {
    const timetable = await Timetable.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!timetable) return res.status(404).json({ message: "Timetable not found" });
    res.status(200).json(timetable);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE timetable (HR only)
export const deleteTimetable = async (req, res) => {
  try {
    const timetable = await Timetable.findByIdAndDelete(req.params.id);
    if (!timetable) return res.status(404).json({ message: "Timetable not found" });
    res.status(200).json({ message: "Timetable deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET timetable by batch (HR, Trainer, Intern)
export const getTimetableByBatch = async (req, res) => {
  try {
    const timetables = await Timetable.find({ batchId: req.params.batchId })
      .populate("trainerId", "name email")
      .populate("batchId", "batchName startDate endDate");
    res.status(200).json(timetables);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET all timetables (optional, e.g., for admin)
export const getTimetables = async (req, res) => {
  try {
    const timetables = await Timetable.find()
      .populate("trainerId", "name email")
      .populate("batchId", "batchName startDate endDate");
    res.status(200).json(timetables);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
