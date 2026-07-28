import axios from "axios";

const api = axios.create({
  baseURL: "https://lastmiledeliverytracker.onrender.com/api",
});

export default api;