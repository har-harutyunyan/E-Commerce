const Cart = require('../models/cart.model');

const cartController = {
  getCart: async (req, res) => {
    try {
      const items = await Cart.getByUserId(req.user.id);
      res.json(items);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  addToCart: async (req, res) => {
    try {
      const { productId, quantity = 1, ...productData } = req.body;
      const item = await Cart.addItem(req.user.id, productId, quantity, productData);
      res.status(201).json(item);
    } catch (error) {
      console.error('Add to cart error:', error);
      res.status(500).json({ message: error.message });
    }
  },

  updateQuantity: async (req, res) => {
    try {
      const { productId } = req.params;
      const { quantity } = req.body;
      const item = await Cart.updateQuantity(req.user.id, productId, quantity);
      res.json(item);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  removeFromCart: async (req, res) => {
    try {
      const { productId } = req.params;
      await Cart.removeItem(req.user.id, productId);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  clearCart: async (req, res) => {
    try {
      await Cart.clear(req.user.id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
};

module.exports = cartController;
