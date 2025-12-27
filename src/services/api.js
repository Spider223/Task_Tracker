const STORAGE_KEY = "tasks_data";

export const api = {
  fetchTasks: async () => {
    await new Promise((res) => setTimeout(res, 500));
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },
  saveTasks: async (tasks) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  },
};
