import express from 'express';
import cors from 'cors';
import postsRouter from './routes/posts.routes.js';
import { notFound, errorHandler } from './middlewares/errorHandler.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/posts', postsRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
