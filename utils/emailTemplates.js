exports.signUpTemplate = async (fullName,otp,otpExpiresAT)=> {
  return `
  <!Doctype html>
  <html lang="en">
  <head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible"content="IE=edge">
  <title>Verify your account</title>
  </head>
  <body>
   <!-- Hidden preheader text for inbox preview-->
   <div>
   
   </div>
  </body>
  </html>
  `
}

exports.resendOtpTemplate = async (fullName,otp,otpExpiresAT)=> {
  return `
  
  `
}