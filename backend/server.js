import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import AuthRoutes from './routes/auth.js'; 

dotenv.config();
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.use('/api', AuthRoutes);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running http://localhost:${PORT}`);
    });
});

