import { Router } from 'express';
import userRoutes from './userRoutes';
import taskRoutes from './taskRoutes';
import meetingRoutes from './meetingRoutes';
import documentRoutes from './documentRoutes';
import messageRoutes from './messageRoutes';
import integrationRoutes from './integrationRoutes';
import contextRoutes from './contextRoutes';
import impactRoutes from './impactRoutes';

const router = Router();

router.use('/users', userRoutes);
router.use('/tasks', taskRoutes);
router.use('/meetings', meetingRoutes);
router.use('/documents', documentRoutes);
router.use('/messages', messageRoutes);
router.use('/integrations', integrationRoutes);
router.use('/context', contextRoutes);
router.use('/impact', impactRoutes);

export default router;
