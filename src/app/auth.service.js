import *as userRepository from "./user.repository.js";
import * as auuthRepository from "./auth.repository.js";
import * as cache from '../../common/cache/redis.js'
import bcrypt from "bcrypt";
import { sendEmail } from "../common/db/email/nodemailer.js";
import crypto from "crypto";
import { toMS } from "../common/db/time.js";
import { access } from "fs";
import jwt from "jsonwebtoken";
import{OAuth2Client} from "google-auth-library";
import { verifyGoogleToken } from "../common/db/google.auth.js";
import { AppError } from "../common/db/errorr/errorr.js";



export async function register(userName,email,password){
    const user = await userRepository.findByEmail(email);
    if(user)
        throw new User already exists;
  const hashedpassword=await  hashPassword(password);
  
const createdUser = await userRepository.createuser({userName:userName,email:email,hashedPassword:hashedpassword});

const code = generateOtp();
  //auuthRepository.createOtp(code,createdUser._id,new Date(Date.now()+toMS(10,"m")));
 await cache.set('otp:${email}',code,toSeconds(15,'m'));

  // todo:send email
await sendEmail(email,"Welcome to our app","Thank you for registering with us ${code}");
delete createdUser.password;
createdUser.password=undefined;
  return createdUser;
}

export async function verfiyAccount(email,code){
const user = await userRepository.findByEmail(email);
if(!user)
throw new AppError("User not found",404);
//const otp = await auuthRepository.findOtpByUserId(user._id);
 const cachedCode=await cache.get ('otp:${email}');
if(!cachedCode)
throw new AppError("Invalid or expired code",400;
if(cachedCode.code !== code)
throw new AppError("Invalid code",400);

const updatedUser = await userRepository.UpdateUser(user._id,{isVerified:true});
//await auuthRepository.deleteOtpByUserId(user._id);

await cache.del('otp:${email}');
}
{
  export async function sendOtp(email){
    const user = await userRepository.findByEmail(email);
    if(!user)
    throw new AppError("User not found",404);
 // await auuthRepository.deleteOtpByUserId(user._id);
  
 await cache.del('otp:${email}');
 const code = generateOtp();

 //await authRepository.createOtp(code,user._id,new Date(Date.now()+toMS(5,"m")));
await cache.set('otp:${email}',code,toSeconds(5,'m'));
 await sendEmail(email,"Your OTP code","Your OTP code is ${code}");
  }
}

export async function login(email,password){
    const user = await userRepository.findByEmail(email);
    if(!user)
        throw new AppError("Invalid email or password",403);
if(!user.isVerified===false)
    throw new AppError("Please verify your account before logging in",400);
    const isMatch = await comparePassword(password,user.Password);
    if(!isMatch)
        throw new AppError("Invalid email or password"403);

     const{
      name: user.userName,
      email: user.email,
      id: user._id,
    };
    const  accessToken = generateAccessToken(payload);
    return accessToken ;
  }
  function verifIdToken(idToken) {
    
const client = new OAuth2Client();
const ticket = await client.verifyIdToken({
  idToken:idToken,
  audience:['12345647586978763542gfwert4'],
  
    });
    return ticket.getPayload();
} 

export async function googleLogin(idToken){
  const payload = await verifIdToken(idToken);

  const user = await userRepository.findByEmail(payload.email);
  if(!user){
  return generateAccessToken({sub:user.id,email:user.email});
  }
   console.log(payload);
  const createdUser = await userRepository.createUser({
    email:payload.email,
    userName:'google',
    isVerified:true,
    profilePicpath:payload.picture,
  });
  return generateAccessToken({sub:createdUser.id,email:createdUser.email});
}
