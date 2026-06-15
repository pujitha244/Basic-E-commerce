const users = [];
let nextUserId = 1;

const getNextUserId = () => nextUserId++;

module.exports = {
  users,
  getNextUserId,
};
