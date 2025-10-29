import { Router } from 'express';
import * as messageController from '../controllers/messageController';

const router = Router();

router.get('/', messageController.getMessages);
router.get('/:id', messageController.getMessageById);
router.post('/', messageController.createMessage);
router.delete('/:id', messageController.deleteMessage);

export default router;
