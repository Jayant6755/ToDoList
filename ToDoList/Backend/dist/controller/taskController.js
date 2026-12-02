"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTask = exports.updateTask = exports.getTasks = exports.createTask = void 0;
const taskmodel_1 = __importDefault(require("../models/taskmodel"));
//create a new task
const createTask = async (req, res) => {
    try {
        const { id: userId, title, completed } = req.body;
        if (!userId || !title) {
            return res.status(400).json({ message: "User ID and title are required" });
        }
        const newTask = new taskmodel_1.default({ userId, title, completed });
        await newTask.save();
        res.status(201).json(newTask);
    }
    catch (error) {
        res.status(500).json({ message: "Error creating task", error });
    }
};
exports.createTask = createTask;
//get all tasks for a user
const getTasks = async (req, res) => {
    try {
        const { id: userId } = req.params;
        const tasks = await taskmodel_1.default.find({ userId });
        res.status(200).json(tasks);
    }
    catch (error) {
        res.status(500).json({ message: "Error fetching tasks", error });
    }
};
exports.getTasks = getTasks;
const updateTask = async (req, res) => {
    try {
        const updates = {};
        if (typeof req.body.title === "string" && req.body.title.trim()) {
            updates.title = req.body.title.trim();
        }
        if (typeof req.body.completed === "boolean") {
            updates.completed = req.body.completed;
        }
        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ message: "A valid title or completed value is required" });
        }
        const task = await taskmodel_1.default.findByIdAndUpdate(req.params.taskId, updates, {
            new: true,
            runValidators: true,
        });
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        res.status(200).json(task);
    }
    catch (error) {
        res.status(500).json({ message: "Error updating task", error });
    }
};
exports.updateTask = updateTask;
const deleteTask = async (req, res) => {
    try {
        const task = await taskmodel_1.default.findByIdAndDelete(req.params.taskId);
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }
        res.status(200).json({ message: "Task deleted" });
    }
    catch (error) {
        res.status(500).json({ message: "Error deleting task", error });
    }
};
exports.deleteTask = deleteTask;
