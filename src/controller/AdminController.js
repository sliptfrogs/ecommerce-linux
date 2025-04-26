import { createUser,findUser, verifyUser } from "../services/userService.js";
import { hashPassword } from "../utils/passwordGenerator.js";
import { generateAccessToken, generateRefreshToken } from "../services/authService.js";

export const AdminRegisterController=async(req,res)=>{
    const username = req.body.username;
    const email = req.body.email;
    const passwordHash = await hashPassword(req.body.passwordHash);
    const role = req.body.role || 'admin';

    const reqBody = {
        username,
        email,
        passwordHash,
        role
    }
    try {
        const user = await createUser(reqBody)
        return res.status(201).json({
            email:user.email,
            password:user.passwordHash
        })
    } catch (error) {
        return res.status(400).json({error:error.message})
    }
}
export const AdminLoginController=async(req,res)=>{
    try {
        const {email,password} = req.body;
        const user = await verifyUser(email,password);
        const refreshToken = await generateRefreshToken(user);
        const accessToken = await generateAccessToken(user);

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true, // Ensures cookie is not accessible by JavaScript
            secure: process.env.NODE_ENV === 'production', // Use 'https' in production
            sameSite: 'Strict', // Prevent CSRF attacks
            maxAge: 7 * 24 * 60 * 60 * 1000, // Refresh token expires in 7 days
          });
          res.status(200).json({
            message: 'Login successful',
            accessToken, // Access token (usually short-lived)
            user: {
              id: user.id,
              username: user.username,
              email: user.email,
              role: user.role,
            },
          });
    } catch (error) {
        return res.status(400).json({
            status:400,
            msg:error.message
        })
    }
}