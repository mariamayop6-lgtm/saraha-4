import {model,Schema}from "mongoose";
import { maxLength, minLength, string } from "zod";

const schema=newSchema({
    content:{type:string,required:true,minLength:1,maxLength:200},
    receiver:{type:schema.Types.ObjectId,ref:'User',required:true},
    sender:{type:schema.Type.ObjectId,ref:"User"}},
    timestamps:true
);

export constmessage=model ('message',schema);
