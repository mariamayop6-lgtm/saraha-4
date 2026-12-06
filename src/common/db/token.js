import {toSeconds} from '../utils/time.js'; 
import jwt from 'jsonwebtoken';

export function generateToken(payload){
    return jwt.sign(payload,'kljhgfdszadfgkjpojihgvfcdtfghjkkjhgfcdsgjk',{expiresIn:toSeconds(1,"h")});
}