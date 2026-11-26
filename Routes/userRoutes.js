const router = require('express').Router()
const {register,verify,login, getAllUsers,getOneUser,forgotPassword,resetPassword} = require('../controller/userController')
const {userValidation,verifyValidation,loginValidation,forgotPassValidation,resetPassValidation} = require('../middleware/user')

router.post('/auth/register',userValidation, register)
router.post('./auth/verify',verifyValidation, verify)
router.post('/auth/login',loginValidation, login)
router.get('/auth/allUsers', getAllUsers)
router.get('/auth/oneUser/:id',getOneUser)
router.post('/auth/forgotPassword',forgotPassValidation, forgotPassword),
router.patch('/auth/resetPassword',resetPassValidation, resetPassword)

module.exports = router