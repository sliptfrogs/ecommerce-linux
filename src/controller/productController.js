import { validationResult } from "express-validator";
import {
  changeStatusProductByIdService,
  completedProductByIdService,
  delteProdcutByIdService,
  fetchAllDraftProduct,
  fetchDraftProduct,
  postProductService,
  updateDraftProduct,
} from "../services/productService.js";
import { addCategory, queryCategory, queryCategorySort, updateCategoryActionService } from "../services/categoryService.js";
import { UpdateImageService } from "../services/updateNewImage.js";
export const productController = async (req, res) => {
  const err = validationResult(req);
  if (err.length > 0) {
    return res.status(400).json({
      status: 400,
      msg: "Bad Request",
      errorValidation: err,
    });
  }
  const {
    userId,
    productName,
    productBrand,
    productCategory,
    productPrice,
    productSalePrice,
    productDiscountPercent,
    productQuantity,
    productDescription,
    productSkinType,
    productIngredients,
    productBenefits,
    productUsageInstructions,
    productSizeVolume,
    productTag,
    productExpireDate,
    productPublishedDate,
    productCertificateTitle,
  } = req.body;
  const productData = {
    adminId: userId,
    categoryId: productCategory,
    name: productName,
    brand: productBrand,
    price: productPrice,
    salePrice: productSalePrice,
    discountPercent: productDiscountPercent === "" ? 0 : productDiscountPercent,
    quantity: productQuantity === "" ? null : productQuantity,
    sizeVolume: productSizeVolume === "" ? null : productSizeVolume,
    description: productDescription,
    skinType: productSkinType,
    tag: productTag,
    ingredient: productIngredients,
    benefit: productBenefits,
    usageInstruction: productUsageInstructions,
    productImageUrl: req.files?.productImage
      ? req.files.productImage.map((file) => file.filename).join(",")
      : null,
    productImageThumbnail: req.files?.productThumbnail
      ? req.files.productThumbnail.map((file) => file.filename).join(",")
      : null,
    certificateImageUrl: req.files?.productCertificateImage
      ? req.files.productCertificateImage.map((file) => file.filename).join(",")
      : null,
    isDraft: 0,
    isIncomplete: 0,
    certificateTitle: productCertificateTitle,
    publishedDate: productPublishedDate,
    expiredDate: productExpireDate,
  };
  try {
    const product = await postProductService(productData);
    return res.status(201).json({
      data: product,
      errorValidation: err,
    });
  } catch (err) {
    return res.json({
      error: err.message,
      errorValidation: err,
    });
  }
};
//post-product as Draft
export const productDraftController = async (req, res) => {
  const error = validationResult(req);
  const {
    userId,
    productName,
    productTitle,
    productBrand,
    productCategory,
    productPrice,
    productSalePrice,
    productDiscountPercent,
    productQuantity,
    productDescription,
    productSkinType,
    productIngredients,
    productBenefits,
    productUsageInstructions,
    productSizeVolume,
    productTag,
    productExpireDate,
    productPublishedDate,
    productCertificateTitle,
  } = req.body;

  const productData = {
    adminId: userId,
    categoryId: productCategory,
    name: productName,
    title: productTitle,
    brand: productBrand,
    price: productPrice,
    salePrice: productSalePrice,
    discountPercent: productDiscountPercent === "" ? 0 : productDiscountPercent,
    quantity: productQuantity === "" ? null : productQuantity,
    tag: productTag,
    sizeVolume: productSizeVolume === "" ? null : productSizeVolume,
    description: productDescription,
    skinType: productSkinType,
    ingredient: productIngredients,
    benefit: productBenefits,
    usageInstruction: productUsageInstructions,
    productImageUrl: req.files?.productImage
      ? req.files.productImage.map((file) => file.filename).join(",")
      : null,
    productThumbnail: req.files?.productThumbnail
      ? req.files.productThumbnail.map((file) => file.filename).join(",")
      : null,
    certificateImageUrl: req.files?.productCertificateImage
      ? req.files.productCertificateImage.map((file) => file.filename).join(",")
      : null,
    certificateTitle: productCertificateTitle,
    publishedDate: productPublishedDate,
    expiredDate: productExpireDate,
  };
  if (productData.productImageUrl === null) {
    delete productData.productImageUrl;
  }
  if (productData.certificateImageUrl === null) {
    delete productData.certificateImageUrl;
  }
  if (productData.productThumbnail === null) {
    delete productData.productThumbnail;
  }

  if (error.errors.length > 0) {
    Object.assign(productData, { isIncomplete: true });
  }
  try {
    const product = await postProductService(productData);
    if (!product) {
      return res.status(404).json({
        status: 400,
        msg: "Bad Request",
      });
    }
    console.log(error.errors);
    
    return res.status(201).json({
      msg: "OK",
      data: product,
    });
  } catch (err) {
    return res.status(400).json({
      error: err,
    });
  }
};
//fetch-all draft product
export const fetchAllDraftProductController = async (req, res) => {
  const product = await fetchAllDraftProduct();
  return res.status(200).json({
    status: 200,
    msg: "OK",
    data: product,
  });
};
//fetch-by id draft product
export const fetchDraftProductController = async (req, res) => {
  try {
    const product = await fetchDraftProduct(req.params.id);

    return res.status(200).json({
      status: 200,
      msg: "OK",
      data: product,
    });
  } catch (error) {
    return res.status(404).json({
      status: 404,
      msg: "Product not found!",
      error: error.message,
    });
  }
};
//delete-by id draft product
export const deleteDraftProductController = async(req,res)=>{
  const pid = req.params.id;
  if(!pid){
    return res.status(400).json({
      status:400,
      msg:'Bad Request',
      description:'Incorrect product ID'
    })
  }
  try {
    const getDeleteStatus = await delteProdcutByIdService(pid);
    if(!getDeleteStatus){
      return res.status(404).json({
        status:404,
        msg:'Not Found',
        error:`Product with id ${pid} not found.`
      })
    }
    return res.status(200).json({
      status:200,
      msg:'OK',
      idDeleted:pid,
      description:getDeleteStatus.message
    })
  } catch (error) {
    return res.status(500).json({
      status:500,
      msg:'Internal Server Error',
      error:error.message
    })
  }


  
}
//delete-by id draft product
export const saveCompletedProductController = async(req,res)=>{
  const pid = req.params.id;
  if(!pid){
    return res.status(400).json({
      status:400,
      msg:'Bad Request',
      description:'Incorrect product ID'
    })
  }
  try {
    const getDeleteStatus = await completedProductByIdService(pid);
    if(!getDeleteStatus){
      return res.status(404).json({
        status:404,
        msg:'Not Found',
        error:`Update product with id ${pid} not found.`
      })
    }
    return res.status(200).json({
      status:200,
      msg:'OK',
      data:getDeleteStatus,
      description:'Product Updated successfully.'
    })
  } catch (error) {
    return res.status(500).json({
      status:500,
      msg:'Internal Server Error',
      error:error.message
    })
  }


  
}
//update status product
export const updateStatusProductController = async(req,res)=>{
  const pid = req.params.id;
  if(!pid){
    return res.status(400).json({
      status:400,
      msg:'Bad Request',
      description:'Incorrect product ID'
    })
  }
  try {
    const getUpdatedProduct = await changeStatusProductByIdService(pid);
    if(!getUpdatedProduct){
      return res.status(404).json({
        status:404,
        msg:'Not Found',
        error:`Update product's status with id ${pid} not found.`
      })
    }
    return res.status(200).json({
      status:200,
      msg:'OK',
      data:getUpdatedProduct,
      description:'Product Updated successfully.'
    })
  } catch (error) {
    return res.status(500).json({
      status:500,
      msg:'Internal Server Error',
      error:error.message
    })
  }


  
}

//Update draft product
export const updateDraftProductController = async (req, res) => {
  const err = validationResult(req);
  const productId = req.params.id;
  if (!productId) {
    return res.status(400).json({
      status: 400,
      msg: "Bad Request",
    });
  }
  const {
    userId,
    productName,
    productBrand,
    productTitle,
    productCategory,
    productPrice,
    productSalePrice,
    productDiscountPercent,
    productQuantity,
    productUpdateDeletedImage,
    productUpdateDeletedCertificateImage,
    productDescription,
    productSkinType,
    productIngredients,
    productBenefits,
    productUsageInstructions,
    productSizeVolume,
    productTag,
    fieldOldThumbnailValue,
    productUpdateDeletedThumbnail,
    productExpireDate,
    productPublishedDate,
    productCertificateTitle,
  } = req.body;

  // Data-push to db
  const productData = {
    updateByAdminId: parseInt(userId),
    categoryId: parseInt(productCategory),
    title: productTitle,
    name: productName,
    brand: productBrand,
    price: productPrice,
    salePrice: productSalePrice,
    discountPercent: productDiscountPercent === "" ? 0 : productDiscountPercent,
    quantity: productQuantity === "" ? null : productQuantity,
    tag: productTag,
    sizeVolume: productSizeVolume === "" ? null : productSizeVolume,
    description: productDescription,
    skinType: productSkinType,
    ingredient: productIngredients,
    benefit: productBenefits,
    usageInstruction: productUsageInstructions,
    productImageUrl: req.files?.productImage
      ? req.files.productImage.map((file) => file.filename).join(",")
      : null,
    productThumbnail: req.files?.productThumbnail
      ? req.files.productThumbnail.map((file) => file.filename).join(",")
      : null,
    certificateImageUrl: req.files?.productCertificateImage
      ? req.files.productCertificateImage.map((file) => file.filename).join(",")
      : null,
    certificateTitle: productCertificateTitle,
    publishedDate: productPublishedDate,
    expiredDate: productExpireDate,
  };


                  /* #Checking-Updating Image Fields */
    /* Product Image updating/pushing */
    const ProductImage =  UpdateImageService(productData.productImageUrl,productUpdateDeletedImage,'productImageUrl')
    if(ProductImage.checkNewField){
      productData.productImageUrl = ProductImage.checkNewField
    }else{
      productData.productImageUrl = ProductImage.checkNewField
      err.errors.push(ProductImage.ErrorField)
    }
    /* Certificate Image */
    const CertificateImage =  UpdateImageService(productData.certificateImageUrl,productUpdateDeletedCertificateImage,'certificateImageUrl')
    if(CertificateImage.checkNewField){
      productData.certificateImageUrl = CertificateImage.checkNewField
    }else{
      productData.certificateImageUrl = CertificateImage.checkNewField
      err.errors.push(CertificateImage.ErrorField)
    }


  /* Thumbnail updating/pushing */
  const ThumbnailUpdatedImage =  UpdateImageService(productData.productThumbnail,productUpdateDeletedThumbnail,'productThumbnail')
  if(ThumbnailUpdatedImage.checkNewField){
    productData.productThumbnail = ThumbnailUpdatedImage.checkNewField
  }else{
    productData.productThumbnail = ThumbnailUpdatedImage.checkNewField
    err.errors.push(ThumbnailUpdatedImage.ErrorField)
  }

  /* Validation Old and new Image */
  if (err.errors.length > 0) {
    Object.assign(productData, { isIncomplete: true });
  } else {
    Object.assign(productData, { isIncomplete: false });
  }

  try {
    const productUpdate = await updateDraftProduct(productId, productData);
    if (!productUpdate) {
      return res.status(404).json({
        status: 404,
        msg: "Product to update not found!",
      });
    }
    return res.status(200).json({
      status: 200,
      msg: "Product update successfully",
      product: productUpdate,
    });
  } catch (error) {
    return res.json({
      status: 500,
      msg: "Internal Server Error",
      error,
    });
  }
};
//add category controller
export const addCategoryController = async (req, res) => {
  const { categoryName, Slug, Description } = req.body;
  const payloads = {
    categoryName: categoryName,
    slug: Slug,
    description: Description,
    categoryThumbnail: req.files["CategoryThumbnail"]
      ? req.files["CategoryThumbnail"].map((file) => file.filename).join(",")
      : null,
  };
  try {
    const category = await addCategory(payloads);
    return res.status(201).json({
      msg: "Created",
      data: category,
    });
  } catch (error) {
    return res.status(400).json({
      msg: "Bad Request error",
      error,
    });
  }
};
//get category data
export const fetchCategoryController = async (req, res) => {
  try {
    const category = await queryCategory();
    return res.status(200).json({
      msg: "OK",
      category,
    });
  } catch (error) {
    throw new error();
  }
};
//sort category
export const fetchCategoryControllerOrderBy = async (req, res) => {
  try {
    const sortBy = req.params.order;

    if(!['DESC','ASC'].includes(sortBy)){
      throw new Error('Sort invalide type')
    }
    const category = await queryCategorySort(sortBy);

    return res.status(200).json({
      msg: "OK",
      category,
    });
  } catch (error) {
    return res.status(400).json({
      status:400,
      msg:'Bad Request',
      description:error.message
    })
  }
};
//disabled category
export const disabedCategoryController=async(req,res)=>{
  const cateId = req.params.id;
  if(!cateId){
    return res.status(400).json({
      status:400,
      msg:'Bad Request',
      description:'Category Id incorrect!'
    })
  }
  try {
    const newRecord = await updateCategoryActionService(cateId);
  
    if (!newRecord) {
      return res.status(404).json({
        status: 404,
        msg: 'Category update not found or update failed.',
      });
    }
  
    return res.status(200).json({
      status: 200,
      msg: 'Category updated successfully.',
      data: newRecord, // Return the updated record in the response
    });
  } catch (error) {
    // Catch any other errors and return 500 status
    return res.status(500).json({
      status: 500,
      msg: error.message || 'Internal Server Error',
      error: error.stack, // You can choose to include `error.stack` for debugging in dev
    });
  }
  
}
