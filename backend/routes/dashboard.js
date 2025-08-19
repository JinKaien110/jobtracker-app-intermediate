import express from 'express';
import ApplicationController from '../controllers/ApplicationController.js';
import { AuthMiddleware } from '../middlewares/AuthMiddleware.js';

const router = express.Router();

router.get('/applications/dashboard', AuthMiddleware, ApplicationController.getDashboardSummary);

export default router;
