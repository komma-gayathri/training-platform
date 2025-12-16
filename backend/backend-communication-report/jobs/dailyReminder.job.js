import Timetable from "../../backend-auth-hr/models/timetable.model.js";
import { sendNotification } from "../services/notification.service.js";

export const dailyReminder = async () => {
  const today = new Date().toLocaleString("en-US", { weekday: "long" });

  const classes = await Timetable.find({ day: today });

  for (let cls of classes) {
    await sendNotification(
      cls.trainerId,
      `Today's class: ${cls.topic} at ${cls.time}`
    );
  }
};
