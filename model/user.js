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
    }
},{timestamps: true})

const userModel = mongoose.model('Users', userSchema)

module.exports = userModel