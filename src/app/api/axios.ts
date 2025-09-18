// api/axios.ts
import axios from "axios";

const api = axios.create({
  baseURL: "https://api.escuelajs.co/api/v1",  // your API base URL
  timeout: 10000,                      // optional: request timeout
  headers: {
    "Content-Type": "application/json"
  }
});

export default api;
