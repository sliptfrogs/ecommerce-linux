import { Sequelize } from "sequelize";
import { config } from "dotenv";
config()
// Initialize Sequelize
export const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USERNAME, process.env.DB_PASSWORD, {
  host: process.env.DB_HOST,
  dialect:process.env.DB_DIALECT,
  port: process.env.DB_PORT,
});

// Test database connection
// sequelize.sync({force:true})
(async () => {
  try {
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error.message);
  }
})();
