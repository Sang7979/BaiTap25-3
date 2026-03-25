const { fail } = require('../utils/apiResponse');

const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.name === 'CastError') {
    return fail(res, 'ID không hợp lệ', 400);
  }

  if (err.code === 11000) {
    return fail(res, 'Dữ liệu bị trùng (unique)', 400, err.keyValue);
  }

  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((item) => item.message);
    return fail(res, 'Dữ liệu không hợp lệ', 400, errors);
  }

  return fail(res, err.message || 'Lỗi máy chủ', err.statusCode || 500);
};

module.exports = errorHandler;
