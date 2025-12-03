const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");

// ORDERS
router.post("/", orderController.createOrder);
router.get("/", orderController.getOrders);
router.get("/customer/:customer_id", orderController.getOrdersByCustomer);
router.get("/restaurant/:restaurant_id", orderController.getOrdersByRestaurant);
router.get("/time", orderController.getOrdersByTime);

module.exports = router;
