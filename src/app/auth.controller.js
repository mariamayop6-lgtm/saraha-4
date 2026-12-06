import* as authservice from "./auth.service.js";    

export async function register(req,res,next){
    try {
        const { userName, email, password } = req.body;
        const user = await authservice.register(userName, email, password);
        res.status(201).json({message:"User created successfully",success:true,data:user});
    } catch (error) {
        next(error);
    }
}


 
export async function verifyAccount(req,res,next){
    try {
        const { email, code } = req.body;
        await authservice.verifyAccount(email, code);
        res..json({message:"Account verified successfully",success:true});
    } catch (error) {
        next(error);
    }


    export async function sendOtp(req,res,next){
        try {
            const { email } = req.body;
            await authservice.sendOtp(email);
            res.json({message:"OTP sent successfully",success:true});
        } catch (error) {
            next(error);
        }


        export async function login(req,res,next){
    try {
        const { email, password } = req.body;
        const token = await authservice.login(email, password);
        res.json({message:"Login successful",success:true,data:{token}});
    } catch (error) {
        next(error);
    }
   
    export async function googleLogin(req,res,next){
        try {
            const { idToken } = req.body;
            const token = await authservice.googleLogin(idToken);
            res.json({message:"Google login successful",success:true,data:{token}});
        } catch (error) {
            next(error);
        }
    }   