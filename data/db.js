const customers = [
  { id: 1, name: "Maverick", phone: "081234567890" },
  { id: 2, name: "Effenberg", phone: "082233445566" },
  { id: 3, name: "Astra", phone: "089912341234" }
];

const restaurants = [
  { id: 1, name: "Warung Ultra Sederhana", description: "Nasi Padang", isOpen: true },
  { id: 2, name: "Toko Ramen", description: "Japanese ramen", isOpen: false },
  { id: 3, name: "Burger Bros", description: "American burgers", isOpen: true }
];

const customerRestaurants = [
  { id: 1, customerId: 1, restaurantId: 1 },
  { id: 2, customerId: 1, restaurantId: 3 },
  { id: 3, customerId: 2, restaurantId: 1 },
  { id: 4, customerId: 3, restaurantId: 2 }
];

const orders = [
  { id: 1, customerId: 1, restaurantId: 1, items: 2, orderTime: "2025-02-01T10:00:00.000Z", etaTime: null },
  { id: 2, customerId: 2, restaurantId: 1, items: 1, orderTime: "2025-02-01T11:00:00.000Z", etaTime: null },
  { id: 3, customerId: 1, restaurantId: 3, items: 3, orderTime: "2025-02-01T12:00:00.000Z", etaTime: null },
  { id: 4, customerId: 3, restaurantId: 2, items: 4, orderTime: "2025-02-01T13:00:00.000Z", etaTime: null },
  { id: 5, customerId: 2, restaurantId: 3, items: 2, orderTime: "2025-02-01T14:00:00.000Z", etaTime: null }
];

function calcEtaISO(orderTimeISO, items) {
  const d = new Date(orderTimeISO);
  const minutesToAdd = (items * 10) + 10;
  d.setMinutes(d.getMinutes() + minutesToAdd);
  return d.toISOString();
}

for (const o of orders) {
  if (!o.etaTime) o.etaTime = calcEtaISO(o.orderTime, o.items);
}

module.exports = { customers, restaurants, customerRestaurants, orders, calcEtaISO };
