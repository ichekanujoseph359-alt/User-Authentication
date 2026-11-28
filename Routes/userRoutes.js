const router = require('express').Router()
const {register,verify,login, getAllUsers,getOneUser,forgotPassword,resetPassword,update,resendOtp,changePassword} = require('../controller/userController')
const {userValidation,verifyValidation,loginValidation,forgotPassValidation,resetPassValidation,updateValidation} = require('../middleware/user')
const {upload} = require('../middleware/multer')

router.post('/auth/register',userValidation, register)
router.post('./auth/verify',verifyValidation, verify)
router.post('/auth/login',loginValidation, login)
router.patch('/auth/update',upload.single('profilePicture'),updateValidation, update)
router.get('/auth/allUsers', getAllUsers)
router.get('/user/:id',getOneUser)
router.post('/auth/forgot-password',forgotPassValidation, forgotPassword)
router.post('/auth/reset-password',resetPassValidation, resetPassword)
router.post('/auth/resend-otp', resendOtp)
router.post('/auth/change-password')


module.exports = router