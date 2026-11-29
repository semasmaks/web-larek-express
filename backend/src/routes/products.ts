import { Router } from 'express';
import { addProduct, getAllProducts } from '../controllers/products';

export const productRouter = Router();
productRouter.get('/product', getAllProducts);
productRouter.post('/product', addProduct);
