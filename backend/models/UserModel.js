import { connectDB } from '../config/db.js';

export const createUser = async (userData) => {
    const db = await connectDB();
    const result = await db.collection('users').insertOne(userData);
    return result;
};

export const findUserByEmail = async (email) => {
    const db = await connectDB();
    return await db.collection('users').findOne({ email });
}