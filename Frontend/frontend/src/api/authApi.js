import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/auth",
});

export const registerUser = async (user) => {
  const res = await API.post("/register", user);
  return res.data;
};

export const loginUser = async (user) => {
  const res = await API.post("/login", user);
  return res.data;
};

export const getProtected = async (token) => {
  const res = await axios.get("http://localhost:5000/api/protected", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
