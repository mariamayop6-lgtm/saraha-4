import { OAuth2Client } from "google-auth-library";
const client = new OAuth2Client();
export async function verifyGoogleToken(idToken) {
    const ticket = await client.verifyIdToken({
        idToken: idToken,
        audience: ['12345647586978763542gfwert4'],  
    });
    return ticket.getPayload();
} 