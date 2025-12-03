const Restaurant = require("../models/restaurant.model");

exports.createRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.create(req.body);
    res.status(201).json(restaurant);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.getAll();
    res.json(restaurants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getRestaurantById = async (req, res) => {
  try {
    const restaurant = await Restaurant.getById(req.params.id);
    if (!restaurant) return res.status(404).json({ message: "Restaurant not found" });
    res.json(restaurant);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getOpenedRestaurants = async (req, res) => {
  try {
    const opened = await Restaurant.getOpened();
    res.json(opened);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getClosedRestaurants = async (req, res) => {
  try {
    const closed = await Restaurant.getClosed();
    res.json(closed);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateRestaurantName = async (req, res) => {
  try {
    const updated = await Restaurant.updateName(req.params.id, req.body.name);
    res.json({ message: "Name updated", updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateRestaurantDesc = async (req, res) => {
  try {
    const updated = await Restaurant.updateDesc(req.params.id, req.body.description);
    res.json({ message: "Description updated", updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateRestaurantStatus = async (req, res) => {
  try {
    const updated = await Restaurant.updateStatus(req.params.id, req.body.is_open);
    res.json({ message: "Status updated", updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteRestaurant = async (req, res) => {
  try {
    await Restaurant.delete(req.params.id);
    res.json({ message: "Restaurant deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
