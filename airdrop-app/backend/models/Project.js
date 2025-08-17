const { DataTypes } = require("sequelize");
const sequelize = require("./index");

const Project = sequelize.define("Project", {
  name: { type: DataTypes.STRING },
  description: { type: DataTypes.TEXT },
  tasks: { type: DataTypes.JSON }, // simpan array task
});

module.exports = Project;
