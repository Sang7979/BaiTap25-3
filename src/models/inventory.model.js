const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: [true, 'product là bắt buộc'],
      unique: true
    },
    stock: {
      type: Number,
      required: true,
      min: [0, 'stock không được âm'],
      default: 0
    },
    reserved: {
      type: Number,
      required: true,
      min: [0, 'reserved không được âm'],
      default: 0
    },
    soldCount: {
      type: Number,
      required: true,
      min: [0, 'soldCount không được âm'],
      default: 0
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

module.exports = mongoose.model('Inventory', inventorySchema);
