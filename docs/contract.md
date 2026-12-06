## design Apis

##register:
method:post
url:api/auth/register
req-header:application/json
req-body:{userName,email,password}
res-headers:application/json
res-success-201:{message:"register successfully",success:true}