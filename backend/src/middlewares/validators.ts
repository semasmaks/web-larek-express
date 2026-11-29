import { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import Products from '../models/products';

export const validateOrder = async (req: Request, res: Response, next: NextFunction) => {
  const {
    payment, email, phone, address, items, total,
  } = req.body;

  if (payment !== 'card' && payment !== 'online') {
    res.status(400).send({ message: 'Выберете способ оплаты' });
    return;
  }
  if (!email
    || !phone
    || !address
    || !Array.isArray(items)
    || items.length === 0) {
    res.status(400).send({ message: 'Введены некорректные данные' });
    return;
  }

  if (items.some((itemId: string) => !mongoose.Types.ObjectId.isValid(itemId))) {
    res.status(400).send({ message: 'Одного или нескольких товаров не существует' });
    return;
  }

  try {
    const products = await Promise.all(
      items.map((itemId: string) => Products.findOne(
        { _id: itemId },
        { price: 1, _id: 0 },
      )),
    );

    if (products.some((product) => product == null)) {
      res.status(400).send({ message: 'Одного или нескольких товаров не существует' });
      return;
    }

    if (products.some((product) => product!.price == null)) {
      res.status(400).send({ message: 'Один или несколько товаров недоступны к покупке' });
      return;
    }

    const totalSum = products.reduce(
      (sum, product) => sum + product!.price!,
      0,
    );

    if (total !== totalSum) {
      res.status(400).send({ message: 'Что-то пошло не так' });
      return;
    }

    next();
  } catch (e) {
    res.status(500).send({ message: e });
  }
};
