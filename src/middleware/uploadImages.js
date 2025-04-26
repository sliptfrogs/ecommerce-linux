import multer from "multer";

const serverStorage = multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,'public/uploads/')
    },
    filename:(req,file,cb)=>{
        const uniqueSuffix = new Date().getSeconds()+new Date().getMinutes()+new Date().getHours()+Date.now() + '-' + Math.round(Math.random()*1E9);
        cb(null, uniqueSuffix + '-' + file.originalname);
    }
})
export const upload = multer({
    storage:serverStorage,
    fileFilter:(req,file,cb)=>{
        const validMimes = ['image/jpeg', 'image/png', 'image/gif'];
        if(!validMimes.includes(file.mimetype)){
            return cb(new Error('Invalid file type'))
        }
        cb(null,true)
    }
})