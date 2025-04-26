import { body,validationResult } from "express-validator"
export const validateRegister=[
    body('username')
        .trim()
        .notEmpty()
        .withMessage('Username is required')
        .isLength({min:3})
        .withMessage('Username must be at least 3 characters long'),
    body('email')
        .trim()
        .notEmpty()
        .withMessage('Email is required')
        .isEmail()
        .withMessage('Invalid Email')
        .custom((value)=>{
            const allowedDomain=['gmail.com'];
            const domain = value.split('@')[1];
            if(!allowedDomain.includes(domain)){
                throw new Error('Invalide domain, Domain suggest: @gmail.com')
            }
            return true;
        }),
    body('passwordHash')
        .trim()
        .isLength({min:8})
        .withMessage('Password must be at least 8 characters long'),
        // .matches('/[a-z]/')
        // .withMessage('Password must contain at least one lowercase letter')
        // .matches('/0-9/')
        // .withMessage('Password must contain at least one number')
        // .matches('/[@$!%*?&#]/')
        // .withMessage('Passowrd must contain at least one character'),
    body('confirmPassword')
        .custom((value,{req})=>{
            if(value !==  req.body.passwordHash){
                throw new Error('Password do not match');
            }
            return true
        }),
]
export const validateLogin=[
    body('email')
        .trim()
        .notEmpty()
        .withMessage('email required')
        .isEmail()
        .withMessage('Invalid email')
        .custom((value)=>{
            const allowedDomain=['gmail.com'];
            const domain = value.split('@')[1];
            if(!allowedDomain.includes(domain)){
                throw new Error('Invalide domain, Domain suggest: @gmail.com')
            }
            return true;
        }),
    body('password')
    .trim()
    .notEmpty()
    .withMessage('Password required')
]
export const handleValidateErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};
