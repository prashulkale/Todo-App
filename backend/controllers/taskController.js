import taskModel from "../models/Task.js";

const getTasks = async (req, res) => {
  try {
    const tasks = await taskModel.find({ assignedTo: req.user }).sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

const createTask = async (req, res) => {
  const taskData = {
    ...req.body,
    assignedTo: req.user
  };
  const task = new taskModel(taskData);
  try {
    const newTask = await task.save();
    res.status(201).json(newTask);
  } catch (error) {
    res.status(409).json({ message: error.message });
  }
};

const updateTask = async (req, res) => {
  const { id } = req.params;
  try {
    const updatedTask = await taskModel.findOneAndUpdate(
      { _id: id, assignedTo: req.user }, 
      req.body, 
      { new: true }
    );
    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found or unauthorized" });
    }
    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteTask = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedTask = await taskModel.findOneAndDelete({ _id: id, assignedTo: req.user });
    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found or unauthorized" });
    }
    res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const reorderTasks = async (req, res) => {
  const { tasks } = req.body;
  try {
    for (let task of tasks) {
      await taskModel.findOneAndUpdate(
        { _id: task.id, assignedTo: req.user }, 
        { status: task.status }
      );
    }
    res.status(200).json({ message: "Tasks reordered successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export { getTasks, createTask, updateTask, deleteTask, reorderTasks };
