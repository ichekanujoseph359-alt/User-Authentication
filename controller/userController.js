const userModel = require('../model/user')
const bcrypt = require('bcrypt')
const sendEmail = require('../utils/email')
const otp_generator = require('otp-generator')
const jwt = require('jsonwebtoken')
const {signUpTemplate,resendOtpTemplate} = require('../utils/emailTemplates')

exports.register = async (req, res)=> {
try{
   const {fullName, email, password} = req.body;
   
   const user = await userModel.findOne({email: email.toLowerCase()})

   if(user){
   return res.status(400).json({
    message: `User with email: ${email} already exists`
   })
   }

   const salt = await bcrypt.genSalt(10)
   const hashedPass = await bcrypt.hash(password, salt)

   const otp = otp_generator.generate(6, { lowerCaseAlphabets: false, upperCaseAlphabets: false, specialChars: false})

   const otpExpiresAt = new Date(new Date() + 2 * 60 * 1000)

    const data = {
    fullName,
    email:email.toLowerCase(),
    password: hashedPass,
    otp,
    otpExpiresAt
   }

   const newUser = await userModel.create(data)

   const emailContent = {
    name:newUser.fullName,
    email:newUser.email,
    subject: "Welcome To Facebook Clone",
    htmlContent: signUpTemplate(newUser.fullName, otp, otpExpiresAt.toLocaleString())
}
   
   await sendEmail(emailContent)

   res.status(201).json({
    message:'User created succesfully',
    data: newUser
   })
}catch(err){
    return res.status(500).json({
        message: err.message
    })
}
}

exports.getAllUsers = async (req,res)=> {
try{
   const users = await userModel.find();

   res.status(200).json({
    message: `Users found and the total is: ${users.lenght}`,
    data: users
   })
}catch(err){
    return res.status(500).json({
    message: err.message
    })
}
}

exports.getOneUser = async (req, res)=> {
try{
const {id} = req.params

const user = await userModel.findById(id);

if(!user){
    return res.status(404).json({
        message: 'User Not Found'
    })
}
}catch(err){
    return res.status(500).json({
    message: err.message
    })
}
}

exports.verify = async (req,res)=> {
    try{
    const {email,otp}= req.body
    const user = await userModel.findOne({email: email.toLowerCase()})

    if(!user){
        return res.status(404).json({
            message: 'User not found'
        })
    }

    if (user.isVerified) {
      return res.status(400).json({ message: 'Account already verified' });
    }

    if(user.otp !== otp || user.otpExpiresAt > new Date()){
        return res.status(400).json({
            message: 'Invalid OTP or Expired'
        })
    }

    // if (user.otpExpires && user.otpExpires < Date.now()) {
    //   return res.status(400).json({ message: 'OTP has expired' });
    // }



    user.isVerified = true;
    user.otp = null

    await user.save()

    res.status(200).json({
        message: 'Account verified',
        data: user
    })
    }catch(err){
      return res.status(500).json({
    message: err.message
    })
    }
}

exports.login = async (req,res)=> {
try{
   const {email,password} = req.body

   const user = await userModel.findOne({email: email.toLowerCase()})

   if(!user){
    return res.status(400).json({
        message: 'Invalid Email or Pass'
    })
   }

   
    const correctPass = await bcrypt.compare(password, user.password)
    if(!correctPass){
    return res.status(400).json({
        message: 'Invalid Email or Pass'
    })
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.status(200).json({
        message: 'login successful',
        data:user,
        token
    })
}catch(err){
    return res.status(500).json({
    message: err.message
    })
}
}

exports.forgotPassword = async (req,res)=> {
    try{
    const {email}= req.body
    const user = await userModel.findOne({email: email.toLowerCase()})

    if(!user){
        return res.status(400).json({
            message: 'User not found'
        })
    }

    const otp = otp_generator.generate(6, { upperCaseAlphabets: false, lowerCaseAlphabets:false, specialChars: false})

    const emailContent = {
    subject: "Reset Password",
    email,
    name: user.fullName,
    htmlContent:`<html><head></head><body><p>Hello, ${user.fullName}</p>we have initialised your request and below is your One-Time-Password<br>
    <h2>${otp}</h2><p>This is the reset code it expires in 5  minutes</p></body></html>`
    }

    if(user.otp !== otp){
        return res.status(400).json({
            message: 'Invalid OTP'
        })
    }


    user.otp = otp
    await sendEmail(emailContent)
    await user.save()

    res.status(200).json({
        message: 'Check your email, a reset code has been sent'
    })

    }catch(err){
    return res.status(500).json({
    message: err.message
    })
    }
}

exports.resetPassword = async (req,res)=> {
  try{
   const {email,otp,newPassword,confirmPassword} = req.body
   const user = await userModel.findOne({email: email.toLowerCase()})

    if(!user){
        return res.status(404).json({
            message: 'User not found'
        })
    }

    if(user.otp !== otp){
       return res.status(400).json({
       message: 'Invalid OTP'
        })
    }

    if(newPassword !== confirmPassword){
        return res.status(400).json({
         message: 'Password is not same as confirmPassword'
        })
    }

    const salt = await bcrypt.genSalt(10)
    user.password = await bcrypt.hash(newPassword, salt)

    user.otp = null
    await user.save()

    res.status(200).json({
    message: 'Password Reset successfully'
    })
  }catch(err){
    return res.status(500).json({
    message: err.message
    })
    }
}

exports.update = async(req,res)=> {
try{
    const {id}=req.params
   const {phoneNumber,Gender,DateofBirth,profilePicture} = req.body
   const file = req.file

   const user = await userModel.findById({_id:id})

   if(!user){
    return res.status(404).json({
        message: 'User not found'
    })
   }

    const data = {
    phoneNumber,
    Gender,
    DateofBirth,
    profilePicture
   }

     if (file) {
      const result = await cloudinary.uploader.upload(file.path)

    
      if (user.profilePicture && user.profilePicture.imageId) {
        await cloudinary.uploader.destroy(user.profilePicture.imageId)
      }

      data.profilePicture = {
        imageUrl: result.secure_url,
        imageId: result.public_id
      }
    }

   const updatedUser = await userModel.findByIdAndUpdate(id,data, {new:true})

    
    res.status(200).json({
    message: 'User updated successfully',
    data:updatedUser
    })
}catch(err){
    return res.status(500).json({
    message: err.message
    })
    }
}

exports.resendOtp = async (req,res)=> {
    try{
    const {email}= req.body
    const user = await userModel.findOne({email: email.toLowerCase()})

    if(!user){
        return res.status(400).json({
            message: 'User not found'
        })
    }

    const otp = otp_generator.generate(6, { upperCaseAlphabets: false, lowerCaseAlphabets:false, specialChars: false})

    const otpExpiresAt = new Date(new Date() + 2 * 60 * 1000)

    const emailContent = {
    subject: "OTP resent",
    email,
    name: user.fullName,
    htmlContent:resendOtpTemplate(user.fullName, otp, otpExpiresAt.toLocaleString())
    }


    user.otp = otp
    user.otpExpiresAt = otpExpiresAt
    await sendEmail(emailContent)
    await user.save()

    res.status(200).json({
        message: 'Check your email, an OTP has been sent'
    })

    }catch(err){
    return res.status(500).json({
    message: err.message
    })
    }
}

exports.changePassword = async (req,res)=> {
try{
   const {id,email} = req.user

   const { oldPassword,newPassword,confirmPassword } = req.body
   const user = await userModel.findById(id)

   if(newPassword !== confirmPassword) {
    return res.status(400).json({
        message: 'Password does not match'
    })
   }

   const verifyPassword = await bcrypt.compare(oldPassword, user.password)
   if(verifyPassword == false){
   return res.status(400).json({
    message: 'Incorrect Password'
   })
   }

   const salt = await bcrypt.genSalt(10)
   const hashedPass = await bcrypt.hash(newPassword, salt)

   user.password = hashedPass
   await user.save()

   res.status(200).json({
    message: 'Password changed successfully'
   })
}catch(err){
    return res.status(500).json({
        message:err.message
    })
}
}