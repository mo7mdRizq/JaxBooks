import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000", // JSON Server base URL
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
