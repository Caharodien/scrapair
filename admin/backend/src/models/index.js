const { Sequelize } = require('sequelize');
const config = require('../config/database');

const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];

const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  {
    host: dbConfig.host,
    port: dbConfig.port,
    dialect: dbConfig.dialect,
    logging: dbConfig.logging
  }
);

// Import models
const User = require('./User');
const Material = require('./Material');
const AdminUser = require('./AdminUser');

// Initialize models with sequelize instance
const models = {
  User: User(sequelize),
  Material: Material(sequelize),
  AdminUser: AdminUser(sequelize)
};

// Set up associations
Object.keys(models).forEach(key => {
  if (models[key].associate) {
    models[key].associate(models);
  }
});

// Sync models with database
sequelize.sync({ alter: process.env.NODE_ENV === 'development' });

module.exports = {
  sequelize,
  ...models
};
