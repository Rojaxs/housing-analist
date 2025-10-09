module.exports = async () => {
  if (global.__MYSQL__) await global.__MYSQL__.stop();
};
