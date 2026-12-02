
import { Request, Response } from 'express';
import User from '../models/usermodel';

type LoginRequestBody = {
  username?: unknown;
  password?: unknown;
};

export const loginUser = async (req: Request, res: Response) => {
  try {
   

    const body: unknown = req.body;
    
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    const { username, password } = body as LoginRequestBody;
    if (
      typeof username !== 'string' ||
      typeof password !== 'string' ||
      !username.trim() ||
      !password
    ) {
      return res.status(400).json({ message: 'Username and password are required' });
    }

    const user = await User.findOne({ username: username.trim() });
    if (!user || user.password !== password) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }
    
    return res.status(200).json({
      message: 'Login successful',
      user: {
        id: user._id,
        username: user.username,
      },
    });
  } catch (error) {
    console.error('Login Error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}