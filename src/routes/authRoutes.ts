import { Router } from 'express';
import * as authController from '../controllers/authControllers/authController';


const router = Router();

router.post('/signup', authController.signupValidation, authController.signup);
router.post('/login', authController.loginValidation, authController.login);
router.get('/me',  authController.getCurrentUser);

export default router;
