import express from 'express';
import path from 'path';
import cors from 'cors';
import mongoose from 'mongoose';
import { productRouter } from './routes/products';
import { orderRouter } from './routes/order';
import { requestLogger, errorLogger } from './middlewares/logger';

const PORT = Number(process.env.PORT) || 3000;

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
mongoose.connect('mongodb://127.0.0.1:27017/weblarek');

app.use(requestLogger);

app.use('/', productRouter);
app.use('/', orderRouter);
app.use('*', (_req, res) => {
  res.status(404).send({ message: 'Запрашиваемая страница не найдена' });
});

app.use(errorLogger);

app.listen(PORT, () => {});
