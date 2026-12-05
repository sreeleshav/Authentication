
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000"
});

export const checkUsername = async (username) => {
  const response = await api.get("/users", {
    params: { username }
  });

  return response.data.length > 0;
};

export const registerUser = async (userData) => {
  const response = await api.post("/users", userData);
  return response.data;
};

export const loginUser = async (email, password) => {
  const response = await api.get("/users", {
    params: { email }
  });

  const user = response.data.find(
    (user) => user.password === password
  );

  return user || null;
};

export const getUserById = async (id) => {
  const response = await api.get(`/users/${id}`);
  return response.data;
};

export const checkEmail = async (email) => {
  const response = await api.get("/users", {
    params: { email }
  });

  return response.data.length > 0;
};

export default api;
