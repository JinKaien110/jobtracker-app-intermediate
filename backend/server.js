import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import { connectDB } from './config/db.js';
import AuthRoutes from './routes/auth.js'; 
import DashboardRoutes from './routes/dashboard.js';

dotenv.config();
const app = express();

app.use(express.json());
app.use(cookieParser());

const PORT = process.env.PORT || 3000;

app.use('/api', AuthRoutes);
app.use('/api', DashboardRoutes);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running http://localhost:${PORT}`);
    });
});

