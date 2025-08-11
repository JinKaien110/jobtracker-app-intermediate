const { MongoClient } = require('mongodb');
const dotenv = require('dotenv');


dotenv.config();

const dbName = process.env.MONGO_DBNAME;
const uri = process.env.MONGO_URI;
const client = new MongoClient(uri);

async function connectDB() {
    try {
        await client.connect();
        console.log('Connected to MongoDB');

        return client.db(dbName);
    } catch (err) {
        console.error('MongoDB connection failed: ', err);
        process.exit(1);
    }
}

module.exports = { connectDB };