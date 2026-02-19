const db = require('../config/database');

class Cart {
  static async getByUserId(userId) {
    const result = await db.query(
      `SELECT ci.id, ci.product_id, ci.quantity, ci.product_name as name, ci.product_price as price, ci.product_image as image, ci.category_name
       FROM cart_items ci
       WHERE ci.user_id = $1`,
      [userId]
    );
    return result.rows;
  }

  static async addItem(userId, productId, quantity, productData) {
    const { name, price, image, category_name } = productData || {};
    const result = await db.query(
      `INSERT INTO cart_items (user_id, product_id, quantity, product_name, product_price, product_image, category_name)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (user_id, product_id)
       DO UPDATE SET 
         quantity = cart_items.quantity + EXCLUDED.quantity, 
         product_name = EXCLUDED.product_name,
         product_price = EXCLUDED.product_price,
         product_image = EXCLUDED.product_image,
         category_name = EXCLUDED.category_name,
         updated_at = CURRENT_TIMESTAMP
       RETURNING *`,
      [userId, productId.toString(), quantity, name, price, image, category_name]
    );
    return result.rows[0];
  }

  static async updateQuantity(userId, productId, quantity) {
    const result = await db.query(
      `UPDATE cart_items
       SET quantity = $3, updated_at = CURRENT_TIMESTAMP
       WHERE user_id = $1 AND product_id = $2
       RETURNING *`,
      [userId, productId.toString(), quantity]
    );
    return result.rows[0];
  }

  static async removeItem(userId, productId) {
    await db.query(
      'DELETE FROM cart_items WHERE user_id = $1 AND product_id = $2',
      [userId, productId]
    );
    return true;
  }

  static async clear(userId) {
    await db.query('DELETE FROM cart_items WHERE user_id = $1', [userId]);
    return true;
  }
}

module.exports = Cart;
