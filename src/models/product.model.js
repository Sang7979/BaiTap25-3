const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Tên sản phẩm là bắt buộc'],
      trim: true
    },
    price: {
      type: Number,
      required: [true, 'Giá sản phẩm là bắt buộc'],
      min: [0, 'Giá không được âm']
    },
    description: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

productSchema.pre('save', function (next) {
  this.$locals.wasNew = this.isNew;
  next();
});

productSchema.post('save', async function (doc, next) {
  try {
    if (this.$locals.wasNew) {
      const Inventory = mongoose.model('Inventory');
      const existing = await Inventory.findOne({ product: doc._id });

      if (!existing) {
        await Inventory.create({
          product: doc._id,
          stock: 0,
          reserved: 0,
          soldCount: 0
        });
      }
    }
    next();
  } catch (error) {
    next(error);
  }
});

module.exports = mongoose.model('Product', productSchema);
