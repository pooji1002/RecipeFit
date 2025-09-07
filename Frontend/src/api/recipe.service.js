import axios from 'axios';

const API_URL = 'http://localhost:8080/api/recipes';

// ✅ Properly include Authorization header with Bearer token
const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  if (!token) {
    console.warn("No token found in localStorage. Requests may fail with 401.");
    return {};
  }
  return {
    "Authorization": `Bearer ${token}`,
    "Content-Type": "application/json"
  };
};

export const getRecipes = () => {
  return axios.get(API_URL, { headers: getAuthHeaders() });
};

export const getUserRecipes = (userId) => {
  return axios.get(`${API_URL}/user/${userId}`, { headers: getAuthHeaders() });
};

export const createRecipe = (recipeData) => {
  const headers = getAuthHeaders();
  if (!headers.Authorization) {
    return Promise.reject(new Error("No authorization token found. Please login."));
  }
  console.log("Sending recipe with token:", headers.Authorization); // Debug
  return axios.post(API_URL, recipeData, { headers });
};

export const updateRecipe = (id, recipeData) => {
  const headers = getAuthHeaders();
  return axios.put(`${API_URL}/${id}`, recipeData, { headers });
};

export const deleteRecipe = (id) => {
  const headers = getAuthHeaders();
  return axios.delete(`${API_URL}/${id}`, { headers });
};

export const searchRecipes = (criteria) => {
  return axios.get(`${API_URL}/search`, {
    params: criteria,
    headers: getAuthHeaders(),
  });
};
