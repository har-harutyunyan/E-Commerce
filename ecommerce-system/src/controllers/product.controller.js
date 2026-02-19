const productModel = require('../models/product.model');
const { success, error } = require('../utils/response');

const getAllProducts = async (req, res) => {
  try {
    const products = await productModel.findAll(50, 0);
    success(res, products, 'Products retrieved');
  } catch (err) {
    error(res, 'Failed to fetch products', 500);
  }
};

const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await productModel.findById(id);

    if (!product) {
      return error(res, 'Product not found', 404);
    }

    success(res, product);
  } catch (err) {
    error(res, 'Failed to fetch product', 500);
  }
};

const createProduct = async (req, res) => {
  try {
    const {
      name, slug, description, price, discount_price, stock_quantity, category_id
    } = req.body;

    if (!name || !slug || !price) {
      return error(res, 'Name, slug and price are required', 400);
    }

    const product = await productModel.create({
      name, slug, description, price, discount_price, stock_quantity, category_id
    });

    success(res, product, 'Product created', 201);
  } catch (err) {
    if (err.code === '23505') {
      return error(res, 'Product with this slug already exists', 409);
    }
    error(res, 'Failed to create product', 500);
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
};