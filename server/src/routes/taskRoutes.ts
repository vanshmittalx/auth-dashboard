import express from 'express';
import { getTasks, createTask, updateTask, deleteTask } from '../controllers/taskController';
import { protect } from '../middleware/authMiddleware';
import { validate } from '../middleware/validationMiddleware';
import { createTaskSchema, updateTaskSchema } from '../utils/schemas';

const router = express.Router();

router.route('/').get(protect, getTasks).post(protect, validate(createTaskSchema), createTask);
router.route('/:id').put(protect, validate(updateTaskSchema), updateTask).delete(protect, deleteTask);

export default router;
