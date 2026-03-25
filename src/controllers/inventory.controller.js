const mongoose = require('mongoose');
const Inventory = require('../models/inventory.model');
const { ok, fail } = require('../utils/apiResponse');

const validatePayload = (product, quantity) => {
  if (!product || !mongoose.Types.ObjectId.isValid(product)) {
    return 'product không hợp lệ';
  }

  if (typeof quantity !== 'number' || Number.isNaN(quantity) || quantity <= 0) {
    return 'quantity phải là số lớn hơn 0';
  }

  return null;
};

const getAllInventories = async (req, res, next) => {
  try {
    const inventories = await Inventory.find()
      .populate('product')
      .sort({ createdAt: -1 });

    return ok(res, 'Lấy toàn bộ inventory thành công', inventories);
  } catch (error) {
    next(error);
  }
};

const getInventoryById = async (req, res, next) => {
  try {
    const inventory = await Inventory.findById(req.params.id).populate('product');

    if (!inventory) {
      return fail(res, 'Không tìm thấy inventory', 404);
    }

    return ok(res, 'Lấy inventory theo ID thành công', inventory);
  } catch (error) {
    next(error);
  }
};

const findInventoryByProduct = async (productId) => {
  return Inventory.findOne({ product: productId }).populate('product');
};

const addStock = async (req, res, next) => {
  try {
    const { product, quantity } = req.body;
    const errorMessage = validatePayload(product, quantity);
    if (errorMessage) return fail(res, errorMessage, 400);

    const inventory = await findInventoryByProduct(product);
    if (!inventory) return fail(res, 'Không tìm thấy inventory của product này', 404);

    inventory.stock += quantity;
    await inventory.save();

    return ok(res, 'Tăng stock thành công', inventory);
  } catch (error) {
    next(error);
  }
};

const removeStock = async (req, res, next) => {
  try {
    const { product, quantity } = req.body;
    const errorMessage = validatePayload(product, quantity);
    if (errorMessage) return fail(res, errorMessage, 400);

    const inventory = await findInventoryByProduct(product);
    if (!inventory) return fail(res, 'Không tìm thấy inventory của product này', 404);

    if (inventory.stock < quantity) {
      return fail(res, 'Stock hiện tại không đủ để trừ', 400);
    }

    inventory.stock -= quantity;
    await inventory.save();

    return ok(res, 'Giảm stock thành công', inventory);
  } catch (error) {
    next(error);
  }
};

const reservation = async (req, res, next) => {
  try {
    const { product, quantity } = req.body;
    const errorMessage = validatePayload(product, quantity);
    if (errorMessage) return fail(res, errorMessage, 400);

    const inventory = await findInventoryByProduct(product);
    if (!inventory) return fail(res, 'Không tìm thấy inventory của product này', 404);

    if (inventory.stock < quantity) {
      return fail(res, 'Stock hiện tại không đủ để reserve', 400);
    }

    inventory.stock -= quantity;
    inventory.reserved += quantity;
    await inventory.save();

    return ok(res, 'Reserve hàng thành công', inventory);
  } catch (error) {
    next(error);
  }
};

const sold = async (req, res, next) => {
  try {
    const { product, quantity } = req.body;
    const errorMessage = validatePayload(product, quantity);
    if (errorMessage) return fail(res, errorMessage, 400);

    const inventory = await findInventoryByProduct(product);
    if (!inventory) return fail(res, 'Không tìm thấy inventory của product này', 404);

    if (inventory.reserved < quantity) {
      return fail(res, 'Số lượng reserved hiện tại không đủ để bán', 400);
    }

    inventory.reserved -= quantity;
    inventory.soldCount += quantity;
    await inventory.save();

    return ok(res, 'Bán hàng thành công', inventory);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllInventories,
  getInventoryById,
  addStock,
  removeStock,
  reservation,
  sold
};
