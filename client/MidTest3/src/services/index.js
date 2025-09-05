import axios from "axios";
import { data } from "react-router-dom";
import { getValueFromLocalStorage } from "../utils/index";

const instance = axios.create({
  baseURL: "http://localhost:8080/",
});

const authInstance = axios.create({
  baseURL: "http://localhost:8080/",
});

authInstance.interceptors.request.use((config) => {
  const token = getValueFromLocalStorage("token");
  if (!token) {
    window.location.href = "/auth/login";
    return config;
  }
  try {
    config.headers.Authorization = `Bearer ${getValueFromLocalStorage(
      "token"
    )}`;
  } catch (error) {
    window.location.href = "/auth/login";
    console.log(error);
  }
  return config;
});

export const login = (email, password) => {
  return instance.post("users/login", { email, password });
};

export const createPost = (data) => {
  return authInstance.post("/posts", data);
};

export const getPosts = () => {
  return authInstance.get("/posts");
};

export const register = (userName, email, password) => {
  return instance.post("users/register", { userName, email, password });
};

export const updatePost = (id, data, apiKey) => {
  return authInstance.put(`/posts/${id}?apiKey=${apiKey}`, data);
};
