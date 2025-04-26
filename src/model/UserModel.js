import { DataTypes } from "sequelize";
import { sequelize } from "../config/sequelize.js";

const UserModel = sequelize.define('user', {
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: { notEmpty: true },
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: { notEmpty: true, isEmail: true },
  },
  passwordHash: {
    type: DataTypes.TEXT,
    allowNull: false,
    validate: { notEmpty: true },
  },
  role: {
    type: DataTypes.ENUM('admin', 'user'),
    defaultValue: 'user',
  },
}, {
  freezeTableName: true,
  timestamps: true,
});

export default UserModel;
