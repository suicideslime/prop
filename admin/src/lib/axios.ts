import axios from "axios";

export const api = axios.create({
  baseURL: "https://localhost:3002/api/escrow", // proxy to your backend
});