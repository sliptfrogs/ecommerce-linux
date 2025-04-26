import { Sequelize, where } from "sequelize";
import { Category } from "../model/index.js";
export const findOrCreateCategory = async (category) => {
  try {
    const [categoryData, created] = await Category.findOrCreate({
      where: { category: category.category },
      // product will add when search name not found
      defaults: category,
    });
    return {
      categoryData, // The found or created category instance
      created, // Boolean: true if created, false if found
    };
  } catch (error) {
    throw error;
  }
};
export const addCategory = async (payloads) => {
  try {
    const existCategory = await Category.findOne({
      where: { categoryName: payloads.categoryName },
    });

    if (existCategory) {
      throw new Error("Category already exists!");
    }
    const category = await Category.create(payloads);
    return category;
  } catch (error) {
    throw error;
  }
};
export const queryCategory = async () => {
  try {
    const category = await Category.findAll();
    if (!category) {
      throw new Error("Category no Data");
    }
    return category;
  } catch (error) {
    throw new error();
  }
};
export const queryCategorySort = async (sortBy) => {
  try {
    const category = await Category.findAll({
      order: [["id", sortBy]],
    });
    if (!category) {
      throw new Error("Category undefine!");
    }
    return category;
  } catch (error) {
    throw Error(error.message);
  }
};
//update active category
export const updateCategoryActionService = async (id) => {
  try {
    // Toggle the value of isActive
    const [affectedRows] = await Category.update(
      {
        isActive: Sequelize.literal("NOT isActive"),
      },
      {
        where: {
          id: id,
        },
      }
    );

    // Check if any rows were updated (affectedRows > 0 means successful update)
    if (affectedRows === 0) {
      throw new Error("Update unsuccessful, no matching category found");
    }

    // Fetch the updated category
    const newUpdate = await Category.findByPk(id);
    if (!newUpdate) {
      throw new Error("Category update not found!");
    }

    return newUpdate;
  } catch (error) {
    console.error(error);
    throw error;  // Rethrow the error after logging
  }
};
