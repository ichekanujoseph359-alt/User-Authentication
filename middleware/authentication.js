const jwt = require('jsonwebtoken')
// const userModel = require('../model/user')

exports.authenticate = async(req,res,next)=> {
    try{
    const header = req.headers.authorization

    if(!header){
        return res.status(401).json({
            message: 'Access denied. No token provided'
        });
    }

    const token = header.split('')[1];
    const decoded = jwt.verify(token,process.env.JWTSECRET)
    req.user = decoded
    }catch(err){
        if(err instanceof jwt.TokenExpiredError || err instanceof jwt.JsonWebTokenError){
        return res.status(401).json({
            message: 'Session expired: Please login to continue'
        })
        }
        return res.status(500).json({
            message:err.message
        })
    }
}