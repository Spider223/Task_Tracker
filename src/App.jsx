import React, { useState, useMemo, useEffect } from "react";
import { api } from "./services/api";
import { useDebounce } from "./hooks/useDebounce";
import TaskForm from "./components/TaskForm";
import TaskItem from "./components/TaskItem";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("date");

  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    api.fetchTasks().then((data) => {
      setTasks(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!loading) api.saveTasks(tasks);
  }, [tasks, loading]);

  const filteredTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        const matchesSearch = task.title
          .toLowerCase()
          .includes(debouncedSearch.toLowerCase());
        const matchesStatus =
          statusFilter === "All" || task.status === statusFilter;
        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        if (sortBy === "name") return a.title.localeCompare(b.title);
        return new Date(a.dueDate) - new Date(b.dueDate);
      });
  }, [tasks, debouncedSearch, statusFilter, sortBy]);

  const addOrUpdateTask = (taskData) => {
    if (editingTask) {
      setTasks(
        tasks.map((t) =>
          t.id === editingTask.id ? { ...taskData, id: t.id } : t
        )
      );
    } else {
      setTasks([...tasks, { ...taskData, id: Date.now() }]);
    }
    closeModal();
  };

  const deleteTask = (id) => {
    if (window.confirm("Delete this task?")) {
      setTasks(tasks.filter((t) => t.id !== id));
    }
  };

  const toggleStatus = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id
          ? { ...t, status: t.status === "Done" ? "Pending" : "Done" }
          : t
      )
    );
  };

  const openModal = (task = null) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setEditingTask(null);
    setIsModalOpen(false);
  };
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Task Tracker</h1>
          <button
            onClick={() => openModal()}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
            + Add Task
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <input
            type="text"
            placeholder="Search Tasks..."
            className="p-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="p-2 border rounded-lg">
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Done">Done</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="p-2 border rounded-lg">
            <option value="date">Sort by Date</option>
            <option value="name">Sort by Name</option>
          </select>
        </div>

        {loading ? (
          <div className="text-center text-gray-500 py-10">
            Loading tasks...
          </div>
        ) : (
          <div className="space-y-3">
            {filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onDelete={deleteTask}
                onEdit={openModal}
                onToggle={toggleStatus}
              />
            ))}
            {filteredTasks.length === 0 && (
              <p className="text-center text-gray-500 py-10">No tasks found.</p>
            )}
          </div>
        )}

        {isModalOpen && (
          <TaskForm
            task={editingTask}
            onSave={addOrUpdateTask}
            onClose={closeModal}
          />
        )}
      </div>
    </div>
  );
}
