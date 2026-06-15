const orders = [];
let nextOrderId = 1;

const getNextOrderId = () => nextOrderId++;

module.exports = {
  orders,
  getNextOrderId,
};
