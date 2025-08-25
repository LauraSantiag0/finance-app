const { DataTypes } = require("sequelize");
const sequelize = require("./index");

const Income = sequelize.define("Income", {
  amount: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  description: {
    type: DataTypes.STRING,
  }
});

module.exports = Income;
