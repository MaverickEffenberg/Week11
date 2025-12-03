const { orders, calcEtaISO } = require("../data/db");

module.exports = {
  create(data) {
    const id = orders.length + 1;
    const orderTime = new Date().toISOString();
    const etaTime = calcEtaISO(orderTime, data.items);

    const newOrder = {
      id,
      customerId: data.customer_id,
      restaurantId: data.restaurant_id,
      items: data.items,
      orderTime,
      etaTime
    };

    orders.push(newOrder);
    return newOrder;
  },

  getAll() {
    return orders;
  },

  getByCustomer(customerId) {
    return orders.filter(o => o.customerId == customerId);
  },

  getByRestaurant(restaurantId) {
    return orders.filter(o => o.restaurantId == restaurantId);
  },

  getByTime() {
    return [...orders].sort((a, b) => new Date(a.orderTime) - new Date(b.orderTime));
  }
};
