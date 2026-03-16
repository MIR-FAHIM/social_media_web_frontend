import axiosInstance from "../../axiosInstance";
import {
  addContent,
  addLike,
  getAllContent,
  removeLike,
  showWhoLikedContent,
} from "../../api_url";

const toFormData = (payload) => {
  if (payload instanceof FormData) return payload;
  const formData = new FormData();
  Object.entries(payload || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      formData.append(key, value);
    }
  });
  return formData;
};

export const fetchPublicFeed = (params = {}) => {
  const query = new URLSearchParams(params).toString();
  const url = query ? `${getAllContent}?${query}` : getAllContent;
  return axiosInstance.get(url);
};

export const likeContent = (payload) =>
  axiosInstance.post(addLike, toFormData(payload));

export const unlikeContent = (payload) =>
  axiosInstance.post(removeLike, toFormData(payload));

export const getContentLikesUser = (contentId) =>
  axiosInstance.get(`${showWhoLikedContent}content_id=${contentId}`);

export const createContent = (payload) =>
  axiosInstance.post(addContent, toFormData(payload));
