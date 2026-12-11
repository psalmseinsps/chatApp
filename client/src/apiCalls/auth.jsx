// src/apiCalls/auth.jsx
import { axiosInstance } from "./index.jsx";

export const SignupUser = async (user) => {
  try {
    const response = await axiosInstance.post("/api/auth/signup", user);
    return response.data;
  } catch (error) {
    return error.response?.data || { message: error.message, success: false };
  }
};

export const LoginUser = async (user) => {
  try {
    const response = await axiosInstance.post("/api/auth/login", user);
    return response.data;
  } catch (error) {
    return error.response?.data || { message: error.message, success: false };
  }
};