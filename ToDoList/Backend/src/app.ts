import express, {Application} from 'express';
import cors from 'cors';

import userRoutes from './Routes/userRoutes';

const app: Application = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to the ToDoList API'
    });
});

app.use('/api/user', userRoutes);

export default app;