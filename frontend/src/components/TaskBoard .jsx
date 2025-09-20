/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { Trash2, Edit, Eye } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  setTasks,
  addTask,
  updateTask,
  removeTask,
} from "../redux/features/task/taskSlice";
import { logout } from "../redux/features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ClipLoader from "react-spinners/ClipLoader";

axios.defaults.withCredentials = true;

const API_URL =
  import.meta.env.VITE_BACKEND_BASE_URL || "http://localhost:3000";

const TaskDetailModal = ({ task, onClose }) => (
  <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center">
  
    <div className="relative bg-zinc-800/90 backdrop-blur-md p-8 rounded-md shadow-[8px_8px_20px_rgba(0,0,0,0.6),-6px_-6px_16px_rgba(255,255,255,0.05)] w-full max-w-md text-white border border-zinc-700">
      <h2 className="text-2xl font-extrabold mb-6 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
        Task Details
      </h2>

      <div className="flex flex-col gap-4 text-sm">
        <p className="flex justify-between border-b border-zinc-700/50 pb-2 gap-2">
          <span className="font-semibold text-zinc-300">Title:</span>
          <span>{task.title}</span>
        </p>
        <p className="flex justify-between border-b border-zinc-700/50 pb-2 gap-2">
          <span className="font-semibold text-zinc-300">Description:</span>
          <span className="text-zinc-400">{task.description}</span>
        </p>
        <p className="flex justify-between border-b border-zinc-700/50 pb-2 gap-2">
          <span className="font-semibold text-zinc-300">Status:</span>
          <span
            className={`px-2 py-0.5 rounded text-xs font-medium
        ${
          task.status === "Pending"
            ? "bg-blue-500/20 text-blue-400 border border-blue-400/30"
            : task.status === "To Do"
            ? "bg-yellow-500/20 text-yellow-400 border border-yellow-400/30"
            : task.status === "In Progress"
            ? "bg-orange-500/20 text-orange-400 border border-orange-400/30"
            : "bg-green-500/20 text-green-400 border border-green-400/30"
        }`}
          >
            {task.status}
          </span>
        </p>
        <p className="flex justify-between border-b border-zinc-700/50 pb-2 gap-2">
          <span className="font-semibold text-zinc-300">Priority:</span>
          <span
            className={`px-2 py-0.5 rounded mdxt-xs
        ${
          task.priority === "High"
            ? "bg-red-500/20 text-red-400 border border-red-400/30"
            : task.priority === "Medium"
            ? "bg-yellow-500/20 text-yellow-400 border border-yellow-400/30"
            : "bg-green-500/20 text-green-400 border border-green-400/30"
        }`}
          >
            {task.priority}
          </span>
        </p>
        <p className="flex justify-between">
          <span className="font-semibold text-zinc-300">Due Date:</span>
          <span>
            {task.dueDate
              ? new Date(task.dueDate).toLocaleDateString()
              : "Not set"}
          </span>
        </p>
      </div>

      <button
        onClick={onClose}
        className="mt-6 w-full py-2 rounded-md bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 font-semibold shadow-lg shadow-blue-900/40 transition-all duration-200"
      >
        Close
      </button>
    </div>
  </div>
);

const CreateTaskModal = ({ onSave, onClose }) => {
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    status: "To Do",
    priority: "Medium",
    dueDate: "",
  });

  const handleSave = () => {
    if (newTask.title.trim()) {
      onSave(newTask);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center">
      <div className="relative bg-zinc-800/90 backdrop-blur-md p-8 rounded-md shadow-[8px_8px_20px_rgba(0,0,0,0.6),-6px_-6px_16px_rgba(255,255,255,0.05)] w-full max-w-md text-white border border-zinc-700">
        <h2 className="text-2xl font-extrabold mb-6 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Create New Task
        </h2>

        {/* Title */}
        <input
          type="text"
          value={newTask.title}
          onChange={(e) =>
            setNewTask({ ...newTask, title: e.target.value })
          }
          placeholder="Task title"
          className="w-full p-3 mb-4 rounded-md bg-zinc-900/60 border border-zinc-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none transition-all"
        />

        {/* Description */}
        <textarea
          value={newTask.description}
          onChange={(e) =>
            setNewTask({ ...newTask, description: e.target.value })
          }
          placeholder="Task description"
          rows="3"
          className="w-full p-3 mb-4 rounded-md bg-zinc-900/60 border border-zinc-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none transition-all"
        />

        {/* Status */}
        <select
          value={newTask.status}
          onChange={(e) =>
            setNewTask({ ...newTask, status: e.target.value })
          }
          className="w-full p-3 mb-4 rounded-md bg-zinc-900/60 border border-zinc-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none transition-all"
        >
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Pending">Pending</option>
          <option value="Done">Done</option>
        </select>

        {/* Priority */}
        <select
          value={newTask.priority}
          onChange={(e) =>
            setNewTask({ ...newTask, priority: e.target.value })
          }
          className="w-full p-3 mb-4 rounded-md bg-zinc-900/60 border border-zinc-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none transition-all"
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        {/* Due Date */}
        <input
          type="date"
          value={newTask.dueDate}
          onChange={(e) =>
            setNewTask({ ...newTask, dueDate: e.target.value })
          }
          className="w-full p-3 mb-6 rounded-md bg-zinc-900/60 border border-zinc-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none transition-all"
        />

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <button
            onClick={handleSave}
            className="px-6 py-2 rounded-md font-semibold bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 shadow-md shadow-blue-900/40 transition-all duration-200"
          >
            Create Task
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-md font-semibold bg-gradient-to-r from-zinc-600 to-zinc-700 hover:from-zinc-500 hover:to-zinc-600 shadow-md transition-all duration-200"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

const EditTaskModal = ({ task, onSave, onClose }) => {
  const [editedTask, setEditedTask] = useState(task);

  const handleSave = () => {
    onSave(editedTask);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center">
      
      <div className="relative bg-zinc-800/90 backdrop-blur-md p-8 rounded-md shadow-[8px_8px_20px_rgba(0,0,0,0.6),-6px_-6px_16px_rgba(255,255,255,0.05)] w-full max-w-md text-white border border-zinc-700">
        <h2 className="text-2xl font-extrabold mb-6 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Edit Task
        </h2>

        {/* Title */}
        <input
          type="text"
          value={editedTask.title}
          onChange={(e) =>
            setEditedTask({ ...editedTask, title: e.target.value })
          }
          placeholder="Task title"
          className="w-full p-3 mb-4 rounded-md bg-zinc-900/60 border border-zinc-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none transition-all"
        />

        {/* Description */}
        <textarea
          value={editedTask.description}
          onChange={(e) =>
            setEditedTask({ ...editedTask, description: e.target.value })
          }
          placeholder="Task description"
          rows="3"
          className="w-full p-3 mb-4 rounded-md bg-zinc-900/60 border border-zinc-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none transition-all"
        />

        {/* Status */}
        <select
          value={editedTask.status}
          onChange={(e) =>
            setEditedTask({ ...editedTask, status: e.target.value })
          }
          className="w-full p-3 mb-4 rounded-md bg-zinc-900/60 border border-zinc-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none transition-all"
        >
          <option value="Pending">Pending</option>
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>

        {/* Priority */}
        <select
          value={editedTask.priority}
          onChange={(e) =>
            setEditedTask({ ...editedTask, priority: e.target.value })
          }
          className="w-full p-3 mb-4 rounded-md bg-zinc-900/60 border border-zinc-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none transition-all"
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        {/* Due Date */}
        <input
          type="date"
          value={editedTask.dueDate ? editedTask.dueDate.split("T")[0] : ""}
          onChange={(e) =>
            setEditedTask({ ...editedTask, dueDate: e.target.value })
          }
          className="w-full p-3 mb-6 rounded-md bg-zinc-900/60 border border-zinc-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none transition-all"
        />

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <button
            onClick={handleSave}
            className="px-6 py-2 rounded-md font-semibold bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 shadow-md shadow-blue-900/40 transition-all duration-200"
          >
            Save
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-md font-semibold bg-gradient-to-r from-zinc-600 to-zinc-700 hover:from-zinc-500 hover:to-zinc-600 shadow-md transition-all duration-200"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

const TaskBoard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [viewTask, setViewTask] = useState(null);
  const [editTask, setEditTask] = useState(null);
  const [createTask, setCreateTask] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const tasks = useSelector((state) => state.tasks.tasks);
  let color = "#ffffff";

  const override = {
    display: "block",
    margin: "0 auto",
    borderColor: "#3498db",
  };

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await axios.get(`${API_URL}/api/v1/tasks`);
        dispatch(setTasks(response.data));
        setLoading(false);
      } catch (err) {
        if (err.response && err.response.status === 401) {
          dispatch(logout());
          navigate("/login");
        } else {
          setError(err.message);
          setLoading(false);
        }
      }
    };

    fetchTasks();
  }, [dispatch, navigate]);

  const columns = {
    todo: {
      id: "todo",
      title: "TODO",
      tasks: tasks.filter((task) => task.status === "To Do"),
    },
    inProgress: {
      id: "inProgress",
      title: "IN PROGRESS",
      tasks: tasks.filter((task) => task.status === "In Progress"),
    },
    pending: {
      id: "pending",
      title: "PENDING",
      tasks: tasks.filter((task) => task.status === "Pending"),
    },
    done: {
      id: "done",
      title: "DONE",
      tasks: tasks.filter((task) => task.status === "Done"),
    },
  };

  const onDragEnd = async (result) => {
    const { source, destination } = result;
    if (!destination) return;

    const task = columns[source.droppableId].tasks[source.index];
    const updatedTask = {
      ...task,
      status:
        destination.droppableId === "todo"
          ? "To Do"
          : destination.droppableId === "inProgress"
          ? "In Progress"
          : destination.droppableId === "pending"
          ? "Pending"
          : "Done",
    };

    try {
      const response = await axios.put(
        `${API_URL}/api/v1/tasks/${task._id}`,
        updatedTask
      );
      dispatch(updateTask(response.data));
    } catch (err) {
      if (err.response && err.response.status === 401) {
        dispatch(logout());
        navigate("/login");
      } else {
        setError(err.message);
      }
    }
  };

  const handleCreateTask = async (newTaskData) => {
    try {
      const response = await axios.post(`${API_URL}/api/v1/tasks`, newTaskData);
      dispatch(addTask(response.data));
    } catch (err) {
      if (err.response && err.response.status === 401) {
        dispatch(logout());
        navigate("/login");
      } else {
        setError(err.message);
      }
    }
  };

  const deleteTask = async (taskId) => {
    try {
      await axios.delete(`${API_URL}/api/v1/tasks/${taskId}`);
      dispatch(removeTask(taskId));
    } catch (err) {
      if (err.response && err.response.status === 401) {
        dispatch(logout());
        navigate("/login");
      } else {
        setError(err.message);
      }
    }
  };

  const handleEditTask = async (updatedTask) => {
    try {
      const response = await axios.put(
        `${API_URL}/api/v1/tasks/${updatedTask._id}`,
        updatedTask
      );
      dispatch(updateTask(response.data));
    } catch (err) {
      if (err.response && err.response.status === 401) {
        dispatch(logout());
        navigate("/login");
      } else {
        setError(err.message);
      }
    }
  };

  if (loading)
    return (
      <div className="flex justify-center text-2xl">
        <h1>
          Loading...
          <ClipLoader
            color={color}
            loading={loading}
            cssOverride={override}
            size={150}
            aria-label="Loading Spinner"
            data-testid="loader"
          />
        </h1>
      </div>
    );
  if (error) return <div>Error: {error}</div>;

  const filteredTasks = tasks.filter(
    (task) =>
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredColumns = {
    todo: {
      ...columns.todo,
      tasks: filteredTasks.filter((task) => task.status === "To Do"),
    },
    inProgress: {
      ...columns.inProgress,
      tasks: filteredTasks.filter((task) => task.status === "In Progress"),
    },
    pending: {
      ...columns.pending,
      tasks: filteredTasks.filter((task) => task.status === "Pending"),
    },
    done: {
      ...columns.done,
      tasks: filteredTasks.filter((task) => task.status === "Done"),
    },
  };

  return (
    <div className="py-4 px-4 sm:px-6 md:px-10 lg:px-20 bg-zinc-800 min-h-[70vh]">
     

    {/* <div className=" rounded-[20px] border border-red-500  bg-slate-300 my-2 h-[60px]  flex align-center  px-10"> */}
       <div className="mb-8 mt-2 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
          <button
           className="bg-blue-400 text-white font-medium px-4 py-2 rounded-lg hover:bg-blue-500 transition-colors w-full sm:w-auto"
           onClick={() => setCreateTask(true)}
          >
            Create Task
          </button>
        <input
          type="text"
          placeholder="Search tasks..."
          className="border py-2 px-5 rounded-xl bg-transparent text-white w-full sm:w-auto sm:min-w-[250px] focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
       
      {/* </div> */}

    </div>


    

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-fr">
         

          {Object.values(filteredColumns).map((column) => {
            // Define colors for each column
            const getColumnColors = (columnId) => {
              switch (columnId) {
                case 'todo':
                  return {
                    header: 'bg-[#a8dbfa]',
                    content: 'bg-[#a8dbfa]'
                  };
                case 'inProgress':
                  return {
                    header: 'bg-slate-300',
                    content: 'bg-slate-300'
                  };
                case 'pending':
                  return {
                    header: 'bg-orange-200',
                    content: 'bg-orange-200'
                  };
                case 'done':
                  return {
                    header: 'bg-green-200',
                    content: 'bg-green-200'
                  };
                default:
                  return {
                    header: 'bg-gray-200',
                    content: 'bg-gray-100'
                  };
              }
            };

            const colors = getColumnColors(column.id);

            return (
              <div key={column.id} className="flex flex-col h-full">
                <div className={`rounded-lg ${colors.header} opacity-80 mb-4`}>
                  <h2 className="font-semibold text-black py-2 px-4 sm:px-6 text-center sm:text-left text-sm sm:text-base">
                    {column.title}  
                  </h2>
                </div>
                <Droppable droppableId={column.id}>
                  {(provided) => (
                    <div
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                      className={`${colors.content} opacity-80 p-4 sm:p-6 rounded-md min-h-[200px] flex flex-col gap-4 sm:gap-6 flex-1`}
                    >
                    {column.tasks.map((task, index) => (
                      <Draggable
                        key={task._id}
                        draggableId={task._id}
                        index={index}
                      >
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className="neumo bg-white/80 text-black rounded-xl py-2 px-4 flex flex-col gap-2 hover:shadow-lg transition-shadow cursor-grab active:cursor-grabbing"
                          >
                            <h2 className="font-semibold">{task.title}</h2>
                            <p className="text-sm line-clamp-2">
                              {task.description}
                            </p>
                            <p className="text-xs text-gray-500">
                              Due:{" "}
                              {task.dueDate
                                ? new Date(task.dueDate).toLocaleDateString()
                                : "Not set"}
                            </p>
                            <div className="flex justify-end -mt-2 gap-2">
                              <button
                                onClick={() => setViewTask(task)}
                                className="text-green-500"
                              >
                                <Eye size={16} />
                              </button>
                              <button
                                onClick={() => setEditTask(task)}
                                className="text-[#3ca8f0]"
                              >
                                <Edit size={14} />
                              </button>
                              <button
                                onClick={() => deleteTask(task._id)}
                                className="text-red-500"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            );
          })}
        </div>
      </DragDropContext>
      {viewTask && (
        <TaskDetailModal task={viewTask} onClose={() => setViewTask(null)} />
      )}
      {editTask && (
        <EditTaskModal
          task={editTask}
          onSave={handleEditTask}
          onClose={() => setEditTask(null)}
        />
      )}
      {createTask && (
        <CreateTaskModal
          onSave={handleCreateTask}
          onClose={() => setCreateTask(false)}
        />
      )}
    </div>



  );
};

export default TaskBoard;
