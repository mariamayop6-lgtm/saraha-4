import {z} from "zod";
 export const registerDto = z.object({
    userName:z.string().trim().min(3).max(20),
    email:z.string().email().trim().toLowerCase(),
    password:z.string().min(6).toLowerCase(),
    profilePic:z.string().optional(),
});

 export const verifyAccountDto = z.object({
    email:z.string().email().trim().toLowerCase(),
    code:z.string().length(6),
});

export const sendOtpDto = z.object({
    email:z.string().email().trim().toLowerCase(),
});

export const loginDto = z.object({
    email:z.string().email().trim().toLowerCase(),
    password:z.string().min(6).toLowerCase(),
}); 

export const googleLoginDto = z.object({
    idToken:z.string(),
});