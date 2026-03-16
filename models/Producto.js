const { DataTypes } = require('sequelize');
const { sequelize } = require('../database');

const Producto = sequelize.define(
  'Producto',
  {
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    precio: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
  },
  {
    tableName: 'productos',
    timestamps: true,
  }
);

module.exports = Producto;