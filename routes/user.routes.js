import express from 'express';  
import { registerUser, getAllUsers, deleteUser, updateUser, sendSampleAuthEmail } from '../controllers/user.controllers.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/send-sample-email', sendSampleAuthEmail);

router.get('/', getAllUsers);

router.delete('/:email', deleteUser);

router.put('/:email', updateUser);

export default router;
