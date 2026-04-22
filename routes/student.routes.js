import express from 'express';
import Student from '../models/student.model.js';
import { createStudent, getAllStudents } from '../controllers/student.controllers.js';

const router = express.Router();
router.post('/create', createStudent);
router.get('/', getAllStudents);
export default router;

