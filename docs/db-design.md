#db design
*user
-userName: String
-email:[String,unique,required]
-password:[String,required in case local provider]
-provider:[String,enum:['google','facebook','local']]
-isVerified:[Boolean,default:false]
-isDeleted:[Boolaen,default:false]
-CreatedAt
-UpdatedAT
=====================================================
*message
-content:String
-attachmentsPath:[String Optional]
-sender:[ObjectId ,Optional ,ref:"user"]
-receiver:[ObjectId,required,ref:"user"]
-isDeleted:[Boolean,default:false]
-CreatedAt
-UpdatedAT
====================================================             
*OTP
-code:[String,length:6]
-userId:Object,ref:"user"
-expiryAt:Date>>01-11-2026:00:00