import mongoose from 'mongoose';

interface IImage {
  fileName: string,
  originalName: string;
}

interface IProduct {
  title: string;
  image: IImage
  category: string;
  description?: string;
  price?: number | null;
}

const productSchema = new mongoose.Schema<IProduct>({
  title: {
    type: String,
    unique: true,
    required: [true, 'Поле "title" должно быть заполнено'],
    minlength: [2, 'Минимальная длина поля "title" - 2'],
    maxlength: [30, 'Максимальная длина поля "title" - 30'],
  },
  image: {
    fileName: {
      type: String,
      required: [true, 'Поле "image.fileName" должно быть заполнено'],
    },
    originalName: {
      type: String,
      required: [true, 'Поле "image.originalName" должно быть заполнено'],
    },
  },
  category: {
    type: String,
    required: [true, 'Поле "category" должно быть заполнено'],
  },
  description: {
    type: String,
    required: false,
  },
  price: {
    type: Number,
    required: false,
    default: null,
    min: [0, 'Поле "price" не может быть отрицательным'],
    validate: {
      validator: (value: number | null) => value === null || Number.isFinite(value),
      message: 'Поле "price" должно содержать корректное число',
    },
  },
}, { versionKey: false });

export default mongoose.model<IProduct>('product', productSchema);
