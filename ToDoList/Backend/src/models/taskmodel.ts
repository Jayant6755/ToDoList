import mongoose, { Schema, Document } from "mongoose";

export interface ITask extends Document {
    userId: string;
    title: string;
    completed: boolean;
}

const taskSchema: Schema<ITask> = new Schema({
    userId: { type: String, required: true },
    title: { type: String, required: true },
    completed: { type: Boolean, default: false },
});

const Task = mongoose.model<ITask>("Task", taskSchema);

export default Task;