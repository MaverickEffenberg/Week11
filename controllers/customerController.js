const db = require("../data/db");

// CREATE a new customer
exports.createCustomer = (req, res) => {
  if (!req.body || !req.body.name || !req.body.phone) {
    return res.status(400).json({ message: "Name and phone are required" });
  }

  const { name, phone } = req.body;

  const newCustomer = {
    id: db.customers.length + 1,
    name,
    phone,
    restaurants: [] // for many-to-many pivot
  };

  db.customers.push(newCustomer);
  res.status(201).json(newCustomer);
};

// READ all customers
exports.getCustomers = (req, res) => {
  res.json(db.customers);
};

// READ one customer by ID
exports.getCustomerById = (req, res) => {
  const id = parseInt(req.params.id);
  const customer = db.customers.find(c => c.id === id);

  if (!customer) return res.status(404).json({ message: "Customer not found" });

  res.json(customer);
};

// UPDATE customer info
exports.updateCustomer = (req, res) => {
  const id = parseInt(req.params.id);
  const { name, phone } = req.body;

  const customer = db.customers.find(c => c.id === id);

  if (!customer) return res.status(404).json({ message: "Customer not found" });

  if (name) customer.name = name;
  if (phone) customer.phone = phone;

  res.json(customer);
};

// UPDATE customer name only
exports.updateCustomerName = (req, res) => {
  const id = parseInt(req.params.id);
  const { name } = req.body;

  const customer = db.customers.find(c => c.id === id);
  if (!customer) return res.status(404).json({ message: "Customer not found" });

  if (!name) return res.status(400).json({ message: "Name is required" });

  customer.name = name;
  res.json({ message: "Name updated", customer });
};

// UPDATE customer phone only
exports.updateCustomerPhone = (req, res) => {
  const id = parseInt(req.params.id);
  const { phone } = req.body;

  const customer = db.customers.find(c => c.id === id);
  if (!customer) return res.status(404).json({ message: "Customer not found" });

  if (!phone) return res.status(400).json({ message: "Phone is required" });

  customer.phone = phone;
  res.json({ message: "Phone updated", customer });
};

// DELETE customer
exports.deleteCustomer = (req, res) => {
  const id = parseInt(req.params.id);

  const index = db.customers.findIndex(c => c.id === id);
  if (index === -1)
    return res.status(404).json({ message: "Customer not found" });

  db.customers.splice(index, 1);

  res.json({ message: "Customer deleted" });
};
