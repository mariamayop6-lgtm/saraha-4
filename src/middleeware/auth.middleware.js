import { AppError } from "../common/db/errorr/errorr";
import { jwt } from "jsonwebtoken  ";


export function authorization(req,res,nex){
   try {
    const authorization=req.headers.authorization;
    if(!authorization)throw new AppError('authorized',401);
    const token =authorization.split('')[1];
    if (!token)throw new AppError('Token is Required',401);
    const playoad=Jmt.verify(token,'kljhgfdszadfakjpoijhgvfcdtfahjkkjhgfcdsghjk');
    req.user=playoad;
    next();
   } 
   catch(error){
    next(error);

    }
}