const orderModel = require('../models/order.model');
const { success, error } = require('../utils/response');

const createOrder = async (req, res) => {
  try {
    const userId = req.currentUser.id;
    const { items, shippingAddress, paymentMethod } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return error(res, 'Order must contain at least one item', 400);
    }

    let total = 0;
    for (const item of items) {
      if (!item.product_id || !item.quantity || item.quantity < 1 || !item.unit_price) {
        return error(res, 'Invalid order item data', 400);
      }
      total += item.quantity * item.unit_price;
    }

    const order = await orderModel.createOrder(
      userId,
      total,
      items,
      shippingAddress || {},
      paymentMethod || 'cash_on_delivery'
    );

    success(res, order, 'Order created successfully', 201);
  } catch (err) {
    console.error(err);
    error(res, 'Failed to create order', 500);
  }
};

const getMyOrders = async (req, res) => {
  try {
    const userId = req.currentUser.id;
    const orders = await orderModel.findOrdersByUser(userId);
    success(res, orders, 'Your orders retrieved');
  } catch (err) {
    error(res, 'Failed to fetch orders', 500);
  }
};

const getOrderById = async (req, res) => {
  try {
    const userId = req.currentUser.id;
    const { id } = req.params;

    const order = await orderModel.findOrderById(id, userId);

    if (!order) {
      return error(res, 'Order not found or does not belong to you', 404);
    }

    success(res, order);
  } catch (err) {
    error(res, 'Failed to fetch order details', 500);
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
};