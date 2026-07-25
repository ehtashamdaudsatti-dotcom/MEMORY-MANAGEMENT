import axios from "axios";

const api = axios.create({
  baseURL:
    process.env.REACT_APP_API_URL ||
    "https://memory-management-psi.vercel.app/api/memory",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;