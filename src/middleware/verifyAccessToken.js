import jwt from 'jsonwebtoken'

export const verifyAccessToken =async(req,res,next)=>{
    const token = req.headers['authorization']?.split(' ')[1];
    if(!token){
        return res.status(403).json({msg:'Access token required'});
    }
    jwt.verify(token,process.env.JWT_ACCESS_KEY,(err,decoded)=>{
        if(err){
            return res.status(403).json({msg:'Invalid or expired access token' });
        }
        req.user = decoded.user;
        next();
    })
}