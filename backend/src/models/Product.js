import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    imageUrl: { type: String },
    icon: { type: String },
    unit: { type: String, default: 'kg' },
    stockQty: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    retailPrice: { type: Number, required: true },
    wholesalePrice: { type: Number, required: true },
    moq: { type: Number, default: 1 },
    tagline: { type: String },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

const Product = mongoose.model('Product', productSchema);
export default Product;
