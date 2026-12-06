import {OTP} from '../models/otp.model.js';

export async function createOtp(code, userId, expiresAt) {
    return await OTP.create({
         code:code,
          userId:userId,
           expiresAt:expiresAt 
        });
    }

    export async function findOtpByUserId(userId) {
        return await OTP.findOne({ userId: userId });
    }
    export async function UpdateUser(userId,date){
 return await User.FindOneAndUpdate({ _id: userId },  date , { returnDocument: 'after' });
    } 
    export async function deleteOtpByUserId(userId) {
        return await OTP.deleteOne({ userId: userId });
    }
    export async function deleteOtpByUserId(userId) {
        return await OTP.deleteOne({ userId: userId })};