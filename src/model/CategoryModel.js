import { DataTypes } from "sequelize";
import { sequelize } from "../config/sequelize.js";

const Category = sequelize.define('Category',{
    categoryName:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    slug:{
        type:DataTypes.STRING,
        allowNull:false
    },
    description:{
        type:DataTypes.STRING,
        allowNull:false
    },
    categoryThumbnail:{
        type:DataTypes.TEXT,
        allowNull:true
    },
    isActive:{
        type:DataTypes.BOOLEAN,
        defaultValue:true
    }
},{
    tableName:'categories',
    freezeTableName:true,
    timestamps:true,
})
export default Category
// const Category = sequelize.define('Category',{
//     category:{
//         type:DataTypes.STRING(255),
//         allowNull:false
//     },
//     description:{
//         type:DataTypes.TEXT,
//         allowNull:true,
//     },
//     skinType:{
//         type:DataTypes.STRING,
//         allowNull:true,
//     },
//     ingredient:{
//         type:DataTypes.TEXT,
//         allowNull:true,
//     },
//     benefit:{
//         type:DataTypes.TEXT,
//         allowNull:true,
//     },
//     instruction:{
//         type:DataTypes.TEXT,
//         allowNull:true,
//     },
//     tags:{
//         type:DataTypes.TEXT,
//         allowNull:true
//     },
//     thumbnail:{
//         type:DataTypes.TEXT,
//         allowNull:true,
//     },
//     imageUrl:{
//         type:DataTypes.TEXT,
//         allowNull:true,
//     },
//     sizeVolume:{
//         type:DataTypes.INTEGER,
//         allowNull:true,
//         defaultValue:0
//     },
//     certificateFrom:{
//         type:DataTypes.STRING,
//         allowNull:true,
//     },
//     certificateImage:{
//         type:DataTypes.TEXT,
//         allowNull:true,
//     },
//     like:{
//         type:DataTypes.INTEGER,
//         defaultValue:0,
//         validate:{min:0}
//     },
//     view:{
//         type:DataTypes.INTEGER,
//         defaultValue:0,
//         validate:{min:0,}
//     },
//     isActive:{
//         type:DataTypes.BOOLEAN,
//         allowNull:true,
//         defaultValue:false
//     },
//     isDraft:{
//         type:DataTypes.BOOLEAN,
//         defaultValue:false
//     },
//     isIncomplete:{
//         type:DataTypes.BOOLEAN,
//         defaultValue:false
//     },
//     publishedDate:{
//         type:DataTypes.DATE,
//         allowNull:true,
//         defaultValue:null
//     },
//     expireDate:{
//         type:DataTypes.DATE,
//         allowNull:true,
//         defaultValue:null
//     },
//     updatedBy:{
//         type:DataTypes.STRING,
//         allowNull:true
//     }
// },{
//     tableName:'categories',
//     freezeTableName:true,
//     timestamps:true,
// })