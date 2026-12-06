import {Router} from "express";
export const authRouter = Router();

export const authController = Router();
authRouter.post("/register",validationMiddleware(registerDto),authController.register);
authRouter.patch("/verify",validationMiddleware(verifyAccountDto),authController.verifyAccount);
authRouter.post("/send-otp",validationMiddleware(sendOtpDto),authController.sendOtp);
authRouter.post("/login",validationMiddleware(loginDto),authController.login);
authRouter.post("/google-login",authController.googleLogin);
