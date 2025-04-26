import jwt from 'jsonwebtoken'
import { config } from 'dotenv'
config();
export const generateRefreshToken =async(user)=>{
    const payload={
        id:user.id,
        email:user.email,
        role:user.role,
    };
    const token = jwt.sign(payload,process.env.JWT_REFRESH_KEY,{expiresIn:process.env.JWT_EXPIRE_REFRESH_TOKEN})

    return token
}
export const generateAccessToken=async(user)=>{
    const payload={
        id:user.id,
        email:user.email,
        role:user.role,
    };
    const token = jwt.sign(payload,process.env.JWT_ACCESS_KEY,{expiresIn:process.env.JWT_EXPIRE_ACCESS_TOKEN})

    return token
}