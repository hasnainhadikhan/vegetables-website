import mongoose from 'mongoose';

const priceSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    customerType: { type: String, enum: ['retail', 'wholesale'], required: true },
    pricePerUnit: { type: Number, required: true },
    effectiveDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const Price = mongoose.model('Price', priceSchema);
export default Price;
