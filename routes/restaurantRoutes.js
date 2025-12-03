const express = require("express");
const router = express.Router();
const restaurantController = require("../controllers/restaurantController");

// RESTAURANT
router.post("/", restaurantController.createRestaurant);
router.get("/", restaurantController.getRestaurants);
router.get("/:id", restaurantController.getRestaurantById);
router.get("/status/opened", restaurantController.getOpenedRestaurants);
router.get("/status/closed", restaurantController.getClosedRestaurants);

router.put("/:id/name", restaurantController.updateRestaurantName);
router.put("/:id/description", restaurantController.updateRestaurantDesc);
router.put("/:id/status", restaurantController.updateRestaurantStatus);

router.delete("/:id", restaurantController.deleteRestaurant);

module.exports = router;
