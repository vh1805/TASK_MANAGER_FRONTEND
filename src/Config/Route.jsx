const baseUrl = import.meta.env.VITE_BASE_URL || "http://localhost:3000";

export const TASKS_ENDPOINTS = {
  CREATE: "/tasks",
  GET: "/tasks",
  UPDATE: "/tasks",
  DELETE: "/tasks",
};

export const API_BASE_URL = baseUrl;
