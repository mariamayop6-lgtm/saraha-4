import z from "zod";
import { Types } from "mongoose";

export const sendMessageDto=z.object({
    content:z.string().trip().min(1).max(200),
    receiver:z.string().refine((val)=>{
        return Types.ObjectId.isValid(val);
    },{message:'receiver must be a value object'
    })
});