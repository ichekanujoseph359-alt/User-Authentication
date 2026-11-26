const router = require('express').Router()
const {register,verify,login, getAllUsers,getOneUser,forgotPassword,resetPassword,update} = require('../controller/userController')
const {userValidation,verifyValidation,loginValidation,forgotPassValidation,resetPassValidation,updateValidation} = require('../middleware/user')
const {upload} = require('../middleware/multer')

router.post('/auth/register',userValidation, register)
router.post('./auth/verify',verifyValidation, verify)
router.post('/auth/login',loginValidation, login)
router.get('/auth/allUsers', getAllUsers)
router.get('/auth/oneUser/:id',getOneUser)
router.post('/auth/forgotPassword',forgotPassValidation, forgotPassword),
router.post('/auth/resetPassword',resetPassValidation, resetPassword)
router.patch('/auth/update',upload.single('profilePicture'),updateValidation, update)

module.exports = router