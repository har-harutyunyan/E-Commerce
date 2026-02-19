const express = require('express');
const authRouter = require('./auth.routes');
const productRouter = require('./products.routes');
const categoryRouter = require('./categories.routes');
const orderRouter = require('./orders.routes');
const cartRouter = require('./cart.routes');

const router = express.Router();

router.use('/auth', authRouter);
router.use('/products', productRouter);
router.use('/categories', categoryRouter);
router.use('/orders', orderRouter);
router.use('/cart', cartRouter);


module.exports = router;