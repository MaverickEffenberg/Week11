const { restaurants } = require("../data/db");

module.exports = {
  create(data) {
    const id = restaurants.length + 1;
    const newRestaurant = { id, ...data };
    restaurants.push(newRestaurant);
    return newRestaurant;
  },

  getAll() {
    return restaurants;
  },

  getById(id) {
    return restaurants.find(r => r.id == id);
  },

  getOpened() {
    return restaurants.filter(r => r.isOpen === true);
  },

  getClosed() {
    return restaurants.filter(r => r.isOpen === false);
  },

  updateName(id, name) {
    const r = restaurants.find(x => x.id == id);
    if (!r) return null;
    r.name = name;
    return r;
  },

  updateDesc(id, description) {
    const r = restaurants.find(x => x.id == id);
    if (!r) return null;
    r.description = description;
    return r;
  },

  updateStatus(id, isOpen) {
    const r = restaurants.find(x => x.id == id);
    if (!r) return null;
    r.isOpen = isOpen;
    return r;
  },

  delete(id) {
    const index = restaurants.findIndex(r => r.id == id);
    if (index === -1) return false;
    restaurants.splice(index, 1);
    return true;
  }
};
