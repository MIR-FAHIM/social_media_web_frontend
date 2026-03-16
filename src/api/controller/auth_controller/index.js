import axiosInstance from "../../axiosInstance";
import {
  getProfile,
  googleLogin,
  login,
  numberExist,
  otpSend,
  register,
  verifyOTP,
} from "../../api_url";

export const loginUser = (payload) => axiosInstance.post(login, payload);

export const registerUser = (payload) => axiosInstance.post(register, payload);

export const loginWithGoogle = (payload) =>
  axiosInstance.post(googleLogin, payload);

export const checkNumberExists = (payload) =>
  axiosInstance.post(numberExist, payload);

export const sendOtp = (payload) => axiosInstance.post(otpSend, payload);

export const verifyOtp = (payload) => axiosInstance.post(verifyOTP, payload);

export const getProfileById = (userId) =>
  axiosInstance.get(`${getProfile}/${userId}`);
