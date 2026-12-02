import express from 'express';
import { loginUser } from '../controller/userController';
import {createTask, deleteTask, getTasks, updateTask} from '../controller/taskController';

const router = express.Router();

router.post('/logkar', loginUser);
router.post('/task', createTask);
router.get('/tasks/:id', getTasks); 
router.patch('/task/:taskId', updateTask);
router.delete('/task/:taskId', deleteTask);
export default router;