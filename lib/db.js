import { Sequelize } from 'sequelize';
import pg from 'pg'; 

const globalForSequelize = global;

export const sequelize =
  globalForSequelize.sequelize ||
  new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    dialectModule: pg, 
    logging: false,
  });

if (process.env.NODE_ENV !== 'production') {
  globalForSequelize.sequelize = sequelize;
}