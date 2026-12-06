import cryto from 'crypto'; 
export function generateOtp(){
    return cryto.randomInt(100000,999999).toString();
}