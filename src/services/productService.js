import { Sequelize } from "sequelize";
import { Category, Product, User } from "../model/index.js";
import { findOrCreateCategory } from "./categoryService.js";

export const postProductService = async (ProductData) => {
  try {
    const categoryId = ProductData.categoryId;
    if (!categoryId) {
      throw new Error("Category ID not found!");
    }
    const draftLatestPost = await Product.create(ProductData);

    const product = Product.findOne({
      where: {
        id: draftLatestPost.id,
      },
      include: [
        {
          model: Category,
          as: "category",
          attributes: ["categoryName", "id"],
        },
        {
          model: User,
          as: "user",
          attributes: ["username", "id"],
        },
      ],
    });
    return product;
  } catch (error) {
    throw error;
  }
};

export const fetchAllDraftProduct = async () => {
  try {
    const products = await Product.findAll({
      include: [
        {
          model: Category,
          as: "category",
          attributes: ["categoryName", "id"],
        },
        {
          model: User,
          as: "user",
          attributes: ["username"],
        },
      ],
      order: [["createdAt", "DESC"]],
    });
    return products;
  } catch (error) {
    console.error("Error fetching draft products:", error.message);
    throw error; // Re-throw the error to handle it in the calling code
  }
};

export const fetchDraftProduct = async (id) => {
  try {
    const product = await Product.findByPk(id);
    if (!id) {
      throw new Error("Product ID is required!");
    }
    if (!product) {
      throw new Error("Not found!");
    }
    return product;
  } catch (error) {
    throw new Error(error.message);
  }
};
export const updateDraftProduct = async (id, updateData) => {
  try {
    const [rowsUpdated] = await Product.update(updateData, {
      where: { id },
    });
    if (rowsUpdated === 0) {
      return null;
    }
    const afterUpdate = await Product.findOne({
      include: [
        {
          model: Category,
          as: "category",
          attributes: ["categoryName", "id"],
        },
        {
          model: User,
          as: "user",
          attributes: ["username", "id"],
        },
      ],
      where: { id },
    });
    return afterUpdate;
  } catch (error) {
    return error.message;
  }
};
export const delteProdcutByIdService = async (id) => {
  try {
    const deleteProduct = await Product.destroy({
      where: { id },
    });
    if (deleteProduct === 0) {
      throw new Error(`Product delete with ID ${id} not found.`);
    }
    return { message: `Product with ID ${id} was deleted.` };
  } catch (error) {
    throw error;
  }
};
export const completedProductByIdService = async (id) => {
  try {
    const [affectedRows] = await Product.update(
      {
        isDraft: Sequelize.literal("NOT isDraft"),
      },
      {
        where: { id },
      }
    );
    if (affectedRows === 0) {
      throw new Error(`Update Product's completed, no matching product found`);
    }
    const newUpdate = await Product.findOne({
      include: [
        {
          model: Category,
          as: "category",
          attributes: ["categoryName", "id"],
        },
        {
          model: User,
          as: "user",
          attributes: ["username", "id"],
        },
      ],
      where: { id },
    });
    if (!newUpdate) {
      throw new Error("Product's completed not found.");
    }
    return newUpdate;
  } catch (error) {
    throw error;
  }
};
export const changeStatusProductByIdService = async (id) => {
  try {
    const [affectedRows] = await Product.update(
      {
        isActive: Sequelize.literal("NOT isActive"),
      },
      {
        where: { id },
      }
    );
    if (affectedRows === 0) {
      throw new Error("Update failed, not matching product found!");
    }
    const newUpdate = await Product.findOne({
      include: [
        {
          model: Category,
          as: "category",
          attributes: ["categoryName", "id"],
        },
        {
          model: User,
          as: "user",
          attributes: ["username", "id"],
        },
      ],
      where: { id },
    });
    if (!newUpdate) {
      throw new Error("Product to change status not found");
    }
    return newUpdate;
  } catch (error) {
    throw error;
  }
};
