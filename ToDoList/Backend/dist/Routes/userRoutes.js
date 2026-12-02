"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const userController_1 = require("../controller/userController");
const taskController_1 = require("../controller/taskController");
const router = express_1.default.Router();
router.post('/logkar', userController_1.loginUser);
router.post('/task', taskController_1.createTask);
router.get('/tasks/:id', taskController_1.getTasks);
router.patch('/task/:taskId', taskController_1.updateTask);
router.delete('/task/:taskId', taskController_1.deleteTask);
exports.default = router;
