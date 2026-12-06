import AppError from "../../common/db/errorr/errorr.js";
export class AppError extends Error {
    constructor(message, statusCode=500) {
        super(message);
        this.statusCode = statusCode;
    }
}   

export const UserNotFound=new AppError('User not found',404);
export const UseALreadyExists=new AppError('User already exists',409);
export const InvaLidCredentials=new AppError('Invalid credentials',403);
export const UserNotVerified=new AppError('User not verified',403);
export const InvalidOTP=new AppError('invalid otp',400);
export const OTPExpired=new AppError(OTP, expired ,400);