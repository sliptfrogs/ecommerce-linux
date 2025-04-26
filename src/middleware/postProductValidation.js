import { check } from "express-validator";
export const postProductValidation = [
  check("productName").notEmpty().withMessage("Name is required"),
  check("productBrand").notEmpty().withMessage("Brand is required"),
  check("productPrice").notEmpty().withMessage("Original Price is required"),
  check("productSalePrice").notEmpty().withMessage("Sale Price is required"),
  check("productQuantity").notEmpty().withMessage("Quantity is required"),
  check("productDescription").notEmpty().withMessage("Description is required"),
  check("productSkinType").notEmpty().withMessage("Skin Type is required"),
  check("productIngredients").notEmpty().withMessage("Ingredients is required"),
  check("productBenefits").notEmpty().withMessage("Benefits is required"),
  check("productUsageInstructions")
    .notEmpty()
    .withMessage("Usage Instructions is required"),
];
export const editProductValidation = [
  check("productName").notEmpty().withMessage("Name is required"),
  check("productBrand").notEmpty().withMessage("Brand is required"),
  check("productPrice").notEmpty().withMessage("Original Price is required"),
  check("productSalePrice").notEmpty().withMessage("Sale Price is required"),
  check("productQuantity").notEmpty().withMessage("Quantity is required"),
  check("productDescription").notEmpty().withMessage("Description is required"),
  check("productSkinType").notEmpty().withMessage("Skin Type is required"),
  check("productIngredients").notEmpty().withMessage("Ingredients is required"),
  check("productBenefits").notEmpty().withMessage("Benefits is required"),
  check("productUsageInstructions").notEmpty().withMessage("Usage instructions is required"),
  check("productSizeVolume").notEmpty().withMessage("Size/Volume is required"),
  check("productPublishedDate").notEmpty().withMessage("Publish Date is required"),
  check("productExpireDate").notEmpty().withMessage("Expiration Date is required"),
  check("productTag").notEmpty().withMessage("Tags is required"),
  check("productCertificateTitle").notEmpty().withMessage("Certificate Title is required"),
];
export const draftProductValidation = [
  check("productName").notEmpty().withMessage("Name is required"),
  check("productPrice").notEmpty().withMessage("Original Price is required"),
  check("productDiscountPercent")
    .notEmpty()
    .withMessage("Discount Percent is required"),
  check("productImageUrl").notEmpty().withMessage("Image is required"),
];
