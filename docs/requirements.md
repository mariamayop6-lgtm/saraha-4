#saraha-app

*tech

-express
-mongoofe/mongodb
-redis for caching
-jsonwebtoken
-hash-password
-login-with-google
-rate-limiter
-error-handling/custom error
===================================================
*phase one

*login with google[BE-google OAuth2]
-idToken from FE
-verify idToken come from google OAuth2
-payLoad of user info: fullName , email, profile pic
-check if a user alreadyexists in DBreturn access Token
-save user into DB and generate accessToken

-login with google FE

-auth flow: [register,verify-account,login,forget-password,send-otp]
-message flow:[send-anonymous-message,send-public-message,view-all-message]
====================================================
*phase two
-auth flow:[login-with-google,refresh-tokens,save-otp-cache-layer]
-message flow:[request-to-know-who-send-this-message,accept,decline,start-conversation]
===================================================
*phase three:
-user flow:[upload profile pic]
=================================================
*otp 
-store otp into redis {cache}
-store otp into database
-invalidate otp after 5 minutes
-delete otp after usage