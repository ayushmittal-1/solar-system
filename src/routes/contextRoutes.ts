import { Router } from 'express';
import * as contextController from '../controllers/contextController';

const router = Router();

router.get('/task/:taskId', contextController.getContextForTask);
router.get('/related/:entityId', contextController.getRelatedEntities);
router.get('/knowledge-graph', contextController.getKnowledgeGraph);

export default router;
