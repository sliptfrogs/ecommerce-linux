import express from 'express'
import { adminRouter } from './src/routes/AdminRouter.js';
import { config } from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors'
import { verifyAccessToken } from './src/middleware/verifyAccessToken.js';
import { refreshAccessToken } from './src/middleware/authController.js';
import { ProductPost } from './src/routes/ProductRoute.js';
import path from 'path'

const app = express();
config()
/* @Middleware setup */
app.use(express.json())
app.use(express.urlencoded({extended:true}));
/* making folder public to public for letting client-side could use image */
app.use('/public', express.static(path.join(path.resolve(), 'public')));

const allowedOrigin =[
    'http://localhost:5173/'
]
// const corsOption={
//     origin:(origin,cb)=>{
//         if(!origin || allowedOrigin.includes(origin)){
//             cb(nul,true)
//         }else{
//             cb(new Error('NOt allowed By cors'));
//         }
//     },
//     method:['POST','GET'],
//     alloweHeader:['Content-Type','Authorization']
// }

//Enable cors
app.use(
  cors({
    origin: 'http://localhost:5173', // Allow requests from this origin
    credentials: true, // Allow cookies and other credentials
    methods: ['GET', 'POST', 'PUT', 'DELETE','PATCH'], // Allow specific methods
    allowedHeaders: ['Content-Type', 'Authorization'], // Allow specific headers
  })
);



//Parse cookies (for refresh token)
app.use(cookieParser())

app.use('/api/auth',adminRouter);
app.use('/api/admin',verifyAccessToken,ProductPost)

app.post('/auth/tokenValidation',verifyAccessToken,(req,res)=>{
    res.status(200).json({
        status:200,
        msg:'OK'
    });
});
app.get('/auth/refreshToken',refreshAccessToken);


app.listen((3000),()=>{
    console.log(`Server running on http://localhost:3000`);
})