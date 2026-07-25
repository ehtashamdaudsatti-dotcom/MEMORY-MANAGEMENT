import axios from "axios";

const api = axios.create({
  baseURL: "https://memory-management-psi.vercel.app/api/memory",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;