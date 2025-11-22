import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/contact",
});

export const sendContact = async (data) => {
  const response = await API.post("/", data);
  return response.data;
};
