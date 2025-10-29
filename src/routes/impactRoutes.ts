import { Router } from 'express';
import * as impactController from '../controllers/impactController';

const router = Router();

router.get('/metrics', impactController.getImpactMetrics);
router.get('/user/:userId', impactController.getUserImpact);
router.get('/team/:teamId', impactController.getTeamImpact);

export default router;
