import axiosInstance from "../../axiosInstance";
import {
  addComment as addCommentUrl,
  getCommentListByVote,
  voteOnComment as voteOnCommentUrl,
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

export const addComment = (payload) =>
  axiosInstance.post(addCommentUrl, toFormData(payload));

export const getCommentsByVote = (contentId) =>
  axiosInstance.get(`${getCommentListByVote}?content_id=${contentId}`);

export const voteOnComment = (payload) =>
  axiosInstance.post(voteOnCommentUrl, toFormData(payload));
