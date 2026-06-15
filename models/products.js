const products = [];
let nextProductId = 1;

const getNextProductId = () => nextProductId++;

module.exports = {
  products,
  getNextProductId,
};
