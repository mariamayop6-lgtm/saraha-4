import * as messageService from './message.service.js';
export async function sendMessage(req,res,next) {
    try{
    const {content,receiver}=req.body;
    const sendId=req.user?.sub;
    await messageService.sendMessage(content,receiver,sendId);
    res.json({message:"message sent successfully",success:true});

    
}
catch (error){
    next(error);
}
}

export async function getMessaes(req,res,next) {
try{
    const userId=req.user?.sub;
    const message=await messageService.getMessages(userId);
    res.json({mesaage:"ok",success:true,date:messages});
} catch(error){
    next(error);
}
    
}