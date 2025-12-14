const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Staff = require("./staff.model");

const Service = sequelize.define(
  "Service",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    parentId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "Services",
        key: "id",
      },
      onDelete: "SET NULL",
    },
  },
  {
    tableName: "Services",
  }
);

Service.hasMany(Service, {
  as: "subServices",
  foreignKey: "parentId",
});

Service.belongsTo(Service, {
  as: "parentService",
  foreignKey: "parentId",
});

Service.belongsToMany(Staff, {
  through: "StaffServices",
  foreignKey: "serviceId",
});

Staff.belongsToMany(Service, {
  through: "StaffServices",
  foreignKey: "staffId",
});


module.exports = Service;
