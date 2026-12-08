import { Router } from 'express';
import notes from './index.js';

const router = Router();

router.use('/', notes);

export default router;
