import z from "zod";
import { AppError } from "../common/db/errorr/errorr";  

export const validationMiddleware = (dto){
    return function(req,res,next){
        const{success,data,error} =z.safeParse(dto,req.body);
        if(!success){

            let messageAr=error.issues.map(error=>'${error.path[0]}:${error.message}');
            console.log(messageArr);
            throw new AppError(messageAr,400);

        }

        }
    
        req.body = data;   
        next();
    }   


