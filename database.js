const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 5432,
    dialect: 'postgres',
    logging: false, // cambia a console.log si quieres ver el SQL
  }
);

async function conectarDB() {
  try {
    await sequelize.authenticate();
    console.log('Conexión a PostgreSQL con Sequelize exitosa.');
  } catch (error) {
    console.error('No se pudo conectar a la base de datos:', error.message);
    throw error;
  }
}

module.exports = {
  sequelize,
  conectarDB,
};