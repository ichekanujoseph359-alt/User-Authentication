const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    confirmPassword:{
        type: String,
        required:true
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    phoneNumber:{
        type:String,
        required:true,
    },
    Gender:{
        type:String,
        enum: ['Male','Female'],
        required:true
    },
    DateofBirth:{
        type:String,
        required:true
    },
    profilePicture:{
        imageUrl:{
            type:String
        },
        imageId:{
            type:String
        }
    },
    otpExpiresAt:{
     type:Date,
    }
},{timestamps: true})

const userModel = mongoose.model('Users', userSchema)

module.exports = userModel