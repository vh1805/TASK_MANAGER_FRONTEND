import axiosInstance from "../../axios";
import { TASKS_ENDPOINTS } from "../Config/Route";

class TaskService {
  async createTask(payload) {
    try {
      const response = await axiosInstance.post(
        TASKS_ENDPOINTS.CREATE,
        payload,
      );
      return response.data;
    } catch (err) {
      console.error("Error creating task:", err);
      throw err;
    }
  }

  async getAllTasks() {
    try {
      const response = await axiosInstance.get(TASKS_ENDPOINTS.GET);
      return response.data;
    } catch (err) {
      console.error("Error fetching tasks:", err);
      throw err;
    }
  }

  async deleteTask(id) {
    try {
      const response = await axiosInstance.delete(
        `${TASKS_ENDPOINTS.DELETE}/${id}`,
      );
      return response.data;
    } catch (err) {
      console.error("Error deleting task:", err);
      throw err;
    }
  }

  async updateTask(id, payload) {
    try {
      const response = await axiosInstance.put(
        `${TASKS_ENDPOINTS.UPDATE}/${id}`,
        payload,
      );
      return response.data;
    } catch (err) {
      console.error("Error updating task:", err);
      throw err;
    }
  }
}

const taskService = new TaskService();

export default taskService;
