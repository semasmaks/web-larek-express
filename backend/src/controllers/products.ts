import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Products from '../models/products';

export const getAllProducts = async (_req: Request, res: Response) => {
  Products.find({}).then((products) => res.status(200).send({
    items: products,
    total: products.length,
  })).catch(() => { res.status(500).send({ message: 'Произошла ошибка' }); });
};

export const addProduct = async (req: Request, res: Response) => {
  try {
    const newProduct = await Products.create({
      ...req.body,
      price: req.body.price ?? null,
    });

    res.status(201).send(newProduct);
  } catch (err) {
    if (
      err instanceof mongoose.mongo.MongoServerError
      && err.code === 11000
    ) {
      res.status(409).send({
        message: 'Товар с таким названием уже существует',
      });
      return;
    }
    if (err instanceof mongoose.Error.ValidationError) {
      res.status(400).send({
        message: 'Некорректные данные товара',
      });
      return;
    }
    res.status(500).send({
      message: 'Произошла ошибка при создании товара',
    });
  }
};
