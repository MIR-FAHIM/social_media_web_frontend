import axiosInstance from "../../axiosInstance";
import { recommendFriends, sendFriendReq } from "../../api_url";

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

export const getRecommendedFriends = (userId) =>
  axiosInstance.get(`${recommendFriends}?user_id=${userId}`);

export const sendFriendRequest = (payload) =>
  axiosInstance.post(sendFriendReq, toFormData(payload));
