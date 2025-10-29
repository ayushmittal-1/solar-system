import { Router } from 'express';
import * as integrationController from '../controllers/integrationController';

const router = Router();

router.get('/', integrationController.getIntegrations);
router.get('/:id', integrationController.getIntegrationById);
router.post('/', integrationController.createIntegration);
router.put('/:id', integrationController.updateIntegration);
router.delete('/:id', integrationController.deleteIntegration);

export default router;
