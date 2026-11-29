import { Request, Response } from 'express';
import mongoose from 'mongoose';

export const postOrder = async (req: Request, res: Response) => {
  const result = {
    id: new mongoose.Types.ObjectId().toString(),
    total: req.body.total,
  };
  res.status(200).send(result);
};
