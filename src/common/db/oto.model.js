import{model} from "mongoose";
const schema = new schema(
  {
    code:{type:String,required:true},
    userId:{type:Schema.Types.ObjectId,ref:"User",required:true},
    expiresAt:{type:Date,index:{expires0},required:true},
 });

