import 'dotenv/config';

import express from 'express';
import cors from 'cors';
import routes from '../routes/index.js';
import ErrorHandler from '../middlewares/error.js';
import { UPLOAD_FOLDER } from '../services/uploads/storage/storage-config.js';

const app = express();

app.use(
  cors({
    origin: 'http://localhost:8080',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }),
);

app.use(express.json());
app.use(routes);

app.use('/uploads', express.static(UPLOAD_FOLDER));

app.use(ErrorHandler);

export default app;
