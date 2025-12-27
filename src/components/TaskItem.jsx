const TaskItem = ({ task, onDelete, onEdit, onToggle }) => {
  const isDone = task.status === "Done";

  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
      <div className="flex items-center gap-4">
        <input
          type="checkbox"
          checked={isDone}
          onChange={() => onToggle(task.id)}
          className="w-5 h-5 cursor-pointer"
        />
        <div>
          <h3
            className={`font-semibold ${
              isDone ? "line-through text-gray-400" : "text-gray-800"
            }`}>
            {task.title}
          </h3>
          <p className="text-sm text-gray-500">Due: {task.dueDate}</p>
        </div>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onEdit(task)}
          className="p-2 text-blue-600 hover:bg-blue-50 rounded">
          Edit
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="p-2 text-red-600 hover:bg-red-50 rounded">
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
