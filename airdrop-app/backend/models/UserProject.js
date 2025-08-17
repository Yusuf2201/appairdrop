const { DataTypes } = require("sequelize");
const sequelize = require("./index");
const User = require("./User");
const Project = require("./Project");

const UserProject = sequelize.define("UserProject", {
  status: { type: DataTypes.STRING, defaultValue: "pending" },
  progress: { type: DataTypes.INTEGER, defaultValue: 0 },
});

User.belongsToMany(Project, { through: UserProject });
Project.belongsToMany(User, { through: UserProject });

module.exports = UserProject;
