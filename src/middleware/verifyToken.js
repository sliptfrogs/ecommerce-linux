import jwt from 'jsonwebtoken'
import { config } from 'dotenv'
config();
export const verifyToken=(req,res,next)=>{
    const token = req.headers['authorization']?.split(' ')[1];
    if(!token){
        return res.status(403).json({msg:'Access token required'});
    }
    jwt.verify(token,process.env.JWT_EXPIRE_ACCESS_TOKEN,(err,decoded=>{
        if(err){
            return res.status(401).json({msg:'Invalid or expired access token'});
        }
        req.user = decoded;
        next()
    }))
}
