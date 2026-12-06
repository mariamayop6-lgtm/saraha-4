import {Message} from "../../common/db/message.model.js";
import { UpdateUser } from "./auth.repository.js";
export async function createMessage(content,receiver,sender) {
    return Message.create({
        content:content,
        receiver:receiver,
        sender:sender

    });
    
}
export async function getMessages(receiver,page,limit) {

    return Message.find(
        {receiver:receiver},
        {__v:0,UpdatedAt:0 },
        {
        sort:{created:-1},
        limit:limit,
        skip:(page-1)*limit,
        populate:{
            path:'sender',
            select:'userName'
        }
});
    
}