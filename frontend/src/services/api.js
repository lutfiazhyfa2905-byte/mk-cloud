import axios from "axios";

const api = axios.create({
  baseURL: "https://mk-cloud-production-9f775202.up.railway.app/"
});

export default api;
