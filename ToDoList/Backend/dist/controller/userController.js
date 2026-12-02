"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const usermodel_1 = __importDefault(require("../models/usermodel"));
const loginUser = async (req, res) => {
    try {
        console.info('Login request received');
        const body = req.body;
        console.log('Request Body:', body);
        if (!body || typeof body !== 'object' || Array.isArray(body)) {
            return res.status(400).json({ message: 'Username and password are required' });
        }
        const { username, password } = body;
        if (typeof username !== 'string' ||
            typeof password !== 'string' ||
            !username.trim() ||
            !password) {
            return res.status(400).json({ message: 'Username and password are required' });
        }
        const user = await usermodel_1.default.findOne({ username: username.trim() });
        if (!user || !(await bcrypt_1.default.compare(password, user.password))) {
            return res.status(401).json({ message: 'Invalid username or password' });
        }
        return res.status(200).json({
            message: 'Login successful',
            user: {
                id: user._id,
                username: user.username,
            },
        });
    }
    catch (error) {
        console.error('Login Error:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
exports.loginUser = loginUser;
