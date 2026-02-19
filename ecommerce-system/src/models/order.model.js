const db = require('../config/database');

const createOrder = async (userId, totalAmount, items, shippingAddress = {}, paymentMethod = 'cash_on_delivery') => {
  const client = await db.getClient();
  try {
    await client.query('BEGIN');

    const orderRes = await client.query(
      `INSERT INTO orders (user_id, total_amount, shipping_address, payment_method)
       VALUES ($1, $2, $3, $4)
       RETURNING id, user_id, total_amount, status, created_at`,
      [userId, totalAmount, shippingAddress, paymentMethod]
    );
    const order = orderRes.rows[0];
    const orderId = order.id;

    for (const item of items) {
      await client.query(
        `INSERT INTO order_items (order_id, product_id, quantity, price_at_time, product_name, product_image_url)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          orderId,
          item.product_id.toString(),
          item.quantity,
          item.unit_price,
          item.name || 'Unknown Product',
          item.image || null
        ]
      );
    }

    await client.query('COMMIT');
    return order;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
};

const findOrdersByUser = async (userId) => {
  const { rows } = await db.query(
    `SELECT o.id, o.total_amount, o.status, o.created_at, o.payment_status,
            COUNT(oi.id) AS item_count
     FROM orders o
     LEFT JOIN order_items oi ON oi.order_id = o.id
     WHERE o.user_id = $1
     GROUP BY o.id
     ORDER BY o.created_at DESC`,
    [userId]
  );
  return rows;
};

const findOrderById = async (orderId, userId) => {
  const { rows } = await db.query(
    `SELECT o.*, 
            json_agg(
              json_build_object(
                'product_id', oi.product_id,
                'quantity', oi.quantity,
                'unit_price', oi.price_at_time,
                'subtotal', oi.subtotal,
                'name', oi.product_name,
                'image', oi.product_image_url
              )
            ) AS items
     FROM orders o
     LEFT JOIN order_items oi ON oi.order_id = o.id
     WHERE o.id = $1 AND o.user_id = $2
     GROUP BY o.id`,
    [orderId, userId]
  );
  return rows[0] || null;
};

module.exports = {
  createOrder,
  findOrdersByUser,
  findOrderById,
};