const { products, getNextProductId } = require("../models/products");

const listProducts = (req, res) => {
  res.json(products);
};

const getProduct = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const product = products.find((p) => p.id === id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.json(product);
};

const createProduct = (req, res) => {
  const { name, price, description } = req.body;
  if (!name || price == null) {
    return res.status(400).json({ message: "Name and price are required" });
  }

  const product = {
    id: getNextProductId(),
    name,
    price,
    description: description || "",
    createdAt: new Date().toISOString(),
  };

  products.push(product);
  res.status(201).json(product);
};

const updateProduct = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const product = products.find((p) => p.id === id);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const { name, price, description } = req.body;
  if (name) product.name = name;
  if (price != null) product.price = price;
  if (description != null) product.description = description;
  res.json(product);
};

const deleteProduct = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  products.splice(index, 1);
  res.status(204).send();
};

module.exports = {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
};
