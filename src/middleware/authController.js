import { generateAccessToken } from "../services/authService.js";
import jwt from 'jsonwebtoken'
import { config } from "dotenv";
config();

export const refreshAccessToken = async(req,res)=>{
    const {refreshToken} = req.cookies;
    if(!refreshToken){
        return res.status(403).json({msg:'Refresh token required'});
    }
    try {
        const decode = jwt.verify(refreshToken,process.env.JWT_EXPIRE_REFRESH_TOKEN);
        const user = {id:decode.id,email: decode.email};
        const newAccessToken = await generateAccessToken(user);

        res.status(200).json({
            msg:'Access token refreshed',
            accessToken: newAccessToken
        })
    } catch (error) {
        res.status(403).json({msg:'Invalid or expired refresh token'})
    }
}