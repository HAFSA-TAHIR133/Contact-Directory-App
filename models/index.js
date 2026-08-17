import { Sequelize, DataTypes } from 'sequelize';
import configJson from '../config/config.json';

const env = process.env.NODE_ENV || 'development';
const config = configJson[env];

const globalForSequelize = global;

export const sequelize =
  globalForSequelize.sequelize ||
  (config.use_env_variable
    ? new Sequelize(process.env[config.use_env_variable], config)
    : new Sequelize(config.database, config.username, config.password, config));

if (process.env.NODE_ENV !== 'production') {
  globalForSequelize.sequelize = sequelize;
}

// Import Contact Model
import { Contact } from './Contact';
export { Contact };