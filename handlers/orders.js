const { orders, getNextOrderId } = require("../models/orders");
const { users } = require("../models/users");
const { products } = require("../models/products");

const listOrders = (req, res) => {
  res.json(orders);
};

const getOrder = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const order = orders.find((o) => o.id === id);
  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }
  res.json(order);
};

const createOrder = (req, res) => {
  const { userId, productIds } = req.body;
  if (!userId || !Array.isArray(productIds) || productIds.length === 0) {
    return res.status(400).json({ message: "userId and productIds are required" });
  }

  const user = users.find((u) => u.id === userId);
  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }

  const orderProducts = productIds.map((productId) => {
    const product = products.find((p) => p.id === productId);
    if (!product) {
      throw new Error(`Product ${productId} not found`);
    }
    return product;
  });

  const order = {
    id: getNextOrderId(),
    userId,
    productIds,
    products: orderProducts,
    total: orderProducts.reduce((sum, product) => sum + Number(product.price), 0),
    createdAt: new Date().toISOString(),
  };

  orders.push(order);
  res.status(201).json(order);
};

const updateOrder = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const order = orders.find((o) => o.id === id);
  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  const { productIds } = req.body;
  if (!Array.isArray(productIds) || productIds.length === 0) {
    return res.status(400).json({ message: "productIds are required" });
  }

  const orderProducts = productIds.map((productId) => {
    const product = products.find((p) => p.id === productId);
    if (!product) {
      throw new Error(`Product ${productId} not found`);
    }
    return product;
  });

  order.productIds = productIds;
  order.products = orderProducts;
  order.total = orderProducts.reduce((sum, product) => sum + Number(product.price), 0);
  res.json(order);
};

const deleteOrder = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = orders.findIndex((o) => o.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Order not found" });
  }

  orders.splice(index, 1);
  res.status(204).send();
};

module.exports = {
  listOrders,
  getOrder,
  createOrder,
  updateOrder,
  deleteOrder,
};
