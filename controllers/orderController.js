const Order = require("../models/order.model");

exports.createOrder = async (req, res) => {
  try {
    const { customer_id, restaurant_id, items } = req.body;

    const eta = 10 + items * 10; // 10 min delivery + 10 per item

    const order = await Order.create({
      customer_id,
      restaurant_id,
      items,
      eta
    });

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.getAll();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getOrdersByCustomer = async (req, res) => {
  try {
    const orders = await Order.getByCustomer(req.params.customer_id);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getOrdersByRestaurant = async (req, res) => {
  try {
    const orders = await Order.getByRestaurant(req.params.restaurant_id);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getOrdersByTime = async (req, res) => {
  try {
    const orders = await Order.getByTime();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
