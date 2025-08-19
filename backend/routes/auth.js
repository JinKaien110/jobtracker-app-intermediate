import express from 'express';
import { loginUser, registerUser, Me } from '../controllers/AuthController.js';
import { AuthMiddleware } from '../middlewares/AuthMiddleware.js';

const router = express.Router();

router.post('/login', loginUser);
router.post('/register', registerUser);
router.get('/auth/me', AuthMiddleware, Me);

export default router;