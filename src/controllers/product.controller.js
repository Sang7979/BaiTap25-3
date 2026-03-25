const Product = require('../models/product.model');
const Inventory = require('../models/inventory.model');
const { ok } = require('../utils/apiResponse');

const createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    const inventory = await Inventory.findOne({ product: product._id }).populate('product');

    return ok(res, 'Tạo sản phẩm thành công và đã tạo inventory tương ứng', {
      product,
      inventory
    }, 201);
  } catch (error) {
    next(error);
  }
};

const getAllProducts = async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    return ok(res, 'Lấy danh sách sản phẩm thành công', products);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProduct,
  getAllProducts
};
