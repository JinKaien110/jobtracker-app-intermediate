import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

export const AuthMiddleware = (req, res, next) => {
    try {
        const AuthHeader = req.headers.authorization;

        if(!AuthHeader || !AuthHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'No token provided' });
        }

        const token = AuthHeader.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;
        next();
    } catch (error) {
        console.log(error);
        return res.status(401).json({ message: 'Invalid or expired token' });
    }
};