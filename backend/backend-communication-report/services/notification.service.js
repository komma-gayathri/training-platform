import Notification from "../models/notification.model.js";

export const sendNotification = async (userId, message) => {
  await Notification.create({ userId, message });
  console.log("🔔 Notification sent:", message);
};
