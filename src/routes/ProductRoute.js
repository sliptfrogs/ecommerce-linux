import { Router } from "express";
import { config } from "dotenv";
import { draftProductValidation, editProductValidation, postProductValidation } from "../middleware/postProductValidation.js";
import { addCategoryController, deleteDraftProductController, disabedCategoryController, fetchAllDraftProductController, fetchCategoryController, fetchCategoryControllerOrderBy, fetchDraftProductController, productController, productDraftController, saveCompletedProductController, updateDraftProductController, updateStatusProductController } from "../controller/productController.js";
import { upload } from "../middleware/uploadImages.js";
config();


export const ProductPost = Router();

//CRUD Draft-product
ProductPost.post('/product',upload.fields([{name:'productImage',maxCount:10},{name:'productCertificateImage',maxCount:10},{name:'productThumbnail',maxCount:10}]),postProductValidation,productController)
ProductPost.patch('/product/:id',updateStatusProductController)
ProductPost.post('/product-draft',upload.fields([{name:'productImage',maxCount:10},{name:'productCertificateImage',maxCount:10},{name:'productThumbnail',maxCount:10}]),postProductValidation,productDraftController)
ProductPost.put('/product-draft/:id',upload.fields([{name:'productImage',maxCount:10},{name:'productCertificateImage',maxCount:10},{name:'productThumbnail',maxCount:10}]),editProductValidation,updateDraftProductController)
ProductPost.get('/product-draft',fetchAllDraftProductController);
ProductPost.get('/product-draft/:id',fetchDraftProductController);
ProductPost.delete('/product-draft/:id',deleteDraftProductController);
ProductPost.patch('/product-draft/:id',saveCompletedProductController);
//ROute Add Category
ProductPost.post('/category',upload.fields([{name:'CategoryThumbnail',maxCount:10}]),addCategoryController)
//Route get all category
ProductPost.get('/category',fetchCategoryController)
ProductPost.get('/category/:order',fetchCategoryControllerOrderBy)
//Route dissabled category
ProductPost.put('/category/:id',disabedCategoryController)
