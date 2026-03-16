import axiosInstance from "../../axiosInstance";
import { getNotifications } from "../../api_url";

export const getNotificationsByUser = (userId) =>
  axiosInstance.get(`${getNotifications}/${userId}`);
