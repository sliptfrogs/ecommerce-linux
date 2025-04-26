import fs from 'fs'

const pathname = '/public/uploads/';

export const unlinkImageService=(imageName)=>{
    fs.unlink(pathname+imageName,(err)=>{
        if(err){
            return false
        }
        return true;
    })

}