import {Request, Response} from "express";
import Task from "../models/taskmodel";

//create a new task
export const createTask = async (req: Request, res: Response) => {
    try {
        const { id: userId, title, completed} = req.body;
        
        if (!userId || !title) {
            return res.status(400).json({message: "User ID and title are required"});
        }
        const newTask = new Task({userId, title, completed});
        await newTask.save();
        res.status(201).json(newTask);
    } catch (error) {
        res.status(500).json({message: "Error creating task", error});
    }
};

//get all tasks for a user
export const getTasks = async (req: Request, res: Response) => {
     
    try {
      
        const {id: userId} = req.params;
        const tasks = await Task.find({userId});
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({message: "Error fetching tasks", error});
    }
};

export const updateTask = async (req: Request, res: Response) => {
    try {
        const updates: { title?: string; completed?: boolean } = {};
        if (typeof req.body.title === "string" && req.body.title.trim()) {
            updates.title = req.body.title.trim();
        }
        if (typeof req.body.completed === "boolean") {
            updates.completed = req.body.completed;
        }
        if (Object.keys(updates).length === 0) {
            return res.status(400).json({message: "A valid title or completed value is required"});
        }

        const task = await Task.findByIdAndUpdate(req.params.taskId, updates, {
            new: true,
            runValidators: true,
        });
        if (!task) {
            return res.status(404).json({message: "Task not found"});
        }
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({message: "Error updating task", error});
    }
};

export const deleteTask = async (req: Request, res: Response) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.taskId);
        if (!task) {
            return res.status(404).json({message: "Task not found"});
        }
        res.status(200).json({message: "Task deleted"});
    } catch (error) {
        res.status(500).json({message: "Error deleting task", error});
    }
};