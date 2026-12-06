import { fileTypeFromBuffer } from "file-type";
import fs from "fs";
import { AppError } from "../common/db/errorr/errorr";

export const filevalidation =async (req, res, next)=>{
    try{
        const filepath=req.file.path;
        const buffer= fs.readFileSync(filepath);
        const type =await fileTypeFromBuffer(buffer);
        const allowedTypes=["image/jpeg","image/png"];
        if (!type|| !allowedTypes.includes(type.mime)){
            fs.unlinkSync(filepath);
        }
        return next();
    }catch(error){
        next(error);
    }
}