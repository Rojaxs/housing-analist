const { MySqlContainer } = require('@testcontainers/mysql');

module.exports = async () => {
  const container = await new MySqlContainer('mysql:8.0').start();

  process.env.DB_HOST = container.getHost();
  process.env.DB_PORT = String(container.getPort());
  process.env.DB_USERNAME = container.getUsername();
  process.env.DB_PASSWORD = container.getUserPassword();
  process.env.DB_DATABASE = container.getDatabase();

  process.env.DB_SYNCHRONIZE = 'true';
  process.env.DB_DROP_SCHEMA = 'true';
  process.env.JWT_SECRET = 'test-secret';

  global.__MYSQL__ = container;
};
