const express = require('express');
const dotenv = require('dotenv');
const { connectDB } = require('./config/db');
const jobRoutes = require('./routes/jobRoutes');

dotenv.config();
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Job Tracker API is running...');
});

app.use('/api/jobs', jobRoutes);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running http://localhost:${PORT}`);
    });
});

