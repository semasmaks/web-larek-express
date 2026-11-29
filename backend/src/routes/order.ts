import { Router } from 'express';
import { postOrder } from '../controllers/order';
import { validateOrder } from '../middlewares/validators';

export const orderRouter = Router();
orderRouter.post('/order', validateOrder, postOrder);
