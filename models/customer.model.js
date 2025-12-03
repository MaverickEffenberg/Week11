const { customers } = require("../data/db");

module.exports = {
  create(data) {
    const id = customers.length + 1;
    const newCustomer = { id, ...data };
    customers.push(newCustomer);
    return newCustomer;
  },

  getById(id) {
    return customers.find(c => c.id == id);
  },

  updateName(id, name) {
    const c = customers.find(x => x.id == id);
    if (!c) return null;
    c.name = name;
    return c;
  },

  updatePhone(id, phone) {
    const c = customers.find(x => x.id == id);
    if (!c) return null;
    c.phone = phone;
    return c;
  },

  delete(id) {
    const index = customers.findIndex(c => c.id == id);
    if (index === -1) return false;
    customers.splice(index, 1);
    return true;
  }
};
