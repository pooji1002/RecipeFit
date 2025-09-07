// src/api/auth.service.js
import axios from "axios";

const authService = {
  login: async (email, password) => {
    return axios.post("http://localhost:8080/api/auth/login", { email, password });
  },

  signup: async (username, email, password) => {
    return axios.post("http://localhost:8080/api/auth/signup", { username, email, password });
  },
};

export default authService;   // <-- missing before!
