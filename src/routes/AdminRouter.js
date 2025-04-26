import {Router} from 'express'
import {AdminRegisterController,AdminLoginController} from '../controller/AdminController.js'
import {validateRegister,validateLogin,handleValidateErrors} from '../middleware/authValidation.js'
export const adminRouter= Router();

adminRouter.post('/register',validateRegister,handleValidateErrors,AdminRegisterController);
adminRouter.post('/login',validateLogin,handleValidateErrors,AdminLoginController);