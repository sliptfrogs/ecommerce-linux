import { sequelize } from "../config/sequelize.js";
import User from './UserModel.js'
import Product from './ProductModel.js'
import Category from "./CategoryModel.js";

/* Association between product and User */
Product.belongsTo(User,{foreignKey:'adminId',as:'user'})
User.hasMany(Product,{foreignKey:'adminId',as:'product'});

/* Association between product and Category */
Product.belongsTo(Category,{foreignKey:'categoryId',as:'category'})
Category.hasMany(Product,{foreignKey:'categoryId',as:'product'})

export {sequelize,User,Product,Category}