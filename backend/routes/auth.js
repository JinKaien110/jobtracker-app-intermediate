import express from 'express';
import { loginUser, registerUser } from '../controllers/AuthController.js';
import { AuthMiddleware } from '../middlewares/AuthMiddleware.js';

const router = express.Router();

router.post('/login', loginUser);
router.post('/register', registerUser);

export default router;