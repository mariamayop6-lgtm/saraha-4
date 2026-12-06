import {Router} from "express";
import { validationMiddleware } from "../middleeware/validation.middleware";
import { sendMessage } from "./message.service";
export const messageRouter = Router();

messageRouter.post('/send-anonymous',messageController.sendMessage);
messageRouter.post('/send-public',authGuard,validationMiddleware(sendMessageDto),messageController.sendMessage);
messageRouter.get('/',authGuard,messageController.getmessages);
