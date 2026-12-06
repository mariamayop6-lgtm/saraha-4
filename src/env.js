export const env = {
  db: { url: process.env.DB_URL },
  nodemailer: {
    user: process.env.NODEMAILER_USER,
    pass: process.env.NODEMAILER_PASS
  },
  jwt: {
    secret: process.env.JWT_SECRET,
  },
  google: {
    webClientId: process.env.WEB_CLIENT_ID
  },
  redis: { url: process.env.REDIS_URL },
}