import { createUser, findUserByEmail } from '../models/UserModel.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();


export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if(!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        const user = await findUserByEmail(email);
        if(!user) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }
        
        const isMatch = await bcrypt.compare(password, user.password );
        if(!isMatch) {
            return res.status(401).json({ message: 'Invalid email or password'});
        }

        const token = jwt.sign(
            { id: user._id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax',
            maxAge: 60 * 60 * 1000 
        });

        res.status(200).json({ 
            message: 'Login successful',
            user: {
                id: user._id,
                email: user.email,
                name: user.name
            }
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Server error', error: error.message });
    }
};

export const registerUser = async (req, res) => {
    try {
        const { email, password, name } = req.body;

        if(!email || !password || !name) {
            return res.status(400).json({ message: "Email, Password and Name are required" });
        }

        const user = await findUserByEmail(email);
        if(user) {
            return res.status(400).json({ message: "Email already exist" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const confirmRegistration = await createUser({ name, email, password: hashedPassword});

        if(confirmRegistration.acknowledged) {
            return res.status(201).json({ message: 'User registered successfully', userId: confirmRegistration.insertedId });
        }

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Registration Failed', error: error.message });
    }
}

export const Me = async (req, res) => {
    try {
        const user = await findUserByEmail(req.user.email);
        if(!user) return res.status(401).json({ message: "User not found" });
        const { password, ...safeUser } = user;
        
        res.json({ user: safeUser});
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Failed fetching Me", error: error.message });
    }
}