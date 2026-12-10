import { axiosInstance } from "./index.js";

export const SignupUser = async (user) => {
  try {
    const response = await axiosInstance.post("/api/auth/signup", user);
    return response.data;
  } catch (error) {
    return error.response?.data || error;
  }
};