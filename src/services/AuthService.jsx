import axios from "axios";

// ✅ Correct backend URL
const BASE_URL = "http://localhost:8081/api";

export const loginUser = async (loginData) => {
  return axios.post(`${BASE_URL}/auth/login`, loginData, { withCredentials: true });
};

export const logoutUser = async () => {
  return axios.post(`${BASE_URL}/auth/logout`, {}, { withCredentials: true });
};

export const registerUser = async (userData) => {
  return axios.post(`${BASE_URL}/users/register`, userData);
};
