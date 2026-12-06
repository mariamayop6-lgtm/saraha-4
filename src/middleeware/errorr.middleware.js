import { success } from "zod";

export function globalErrorrHandler(erorr,req,res,_next){
    res.status({error,statusCode|| 500})

.json({message:error.message,success:false});
}
