import axiosInstance from "../../axiosInstance";
import { getAllContent } from "../../api_url";

export const fetchPublicFeed = (params = {}) => {
  const query = new URLSearchParams(params).toString();
  const url = query ? `${getAllContent}?${query}` : getAllContent;
  return axiosInstance.get(url);
};
