import*as userRepository from '../user/user.repositoy.js';
import *as messageRepositroy from './message.repository.js';
import { AppError, UserNotFound } from '../common/db/errorr/errorr';

export async function sendMessage(content,receiver,sender) {
    const user =await userRepository.findUserById(receiver);
    if (!user) throw UserNotFound;
    await messageRepositroy.createMessage(content,receiver,sender);
    
}
export async function getMessages(userId,page =1 ,limit=10) {

    const message= await messageRepositroy.getMessages(userId,page,limit);
    if(messageRepositroy.length===0)throw new AppError('No message found',404);
    return messages;
}

    
