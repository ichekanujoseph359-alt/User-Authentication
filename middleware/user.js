const Joi = require("joi");
// const department = require("../models/department");

const userValidation = (req, res, next) => {
const schema = Joi.object({
fullName: Joi.string().trim().pattern(new RegExp('^[A-Za-z]{3,}$')).required().messages({
      "any.required": "FullName is required.",
      "string.empty": "FullName cannot be empty",
      "string.pattern.base": "FullName must be letters only, and must be at least 3 characters."
    }),
    email: Joi.string().email().trim().required().messages({
      "any.required": "Email is required",
      "string.empty": "Email cannot be empty",
      "string.email": "Email must be a valid email format"
    }),
    password: Joi.string().max(8).min(8).required().messages({
        "any.required":"Password is required",
        "any.empty":"Password cannot be empty",
        "string.max":"Password must be at least 8 characters",
        "string.min":"Password must be 8 character long"
    })
})

const { error } = schema.validate(req.body);
  
  if (error) {
   return res.status(400).json({
      message: error.details[0].message
    })
  }

  next()
};

const verifyValidation = (req,res,next)=> {
    const schema = Joi.object({
    email:Joi.string().email().trim().required().messages({
    "any.required": "Email is required",
    "string.empty": "Email cannot be empty",
    "string.email": "Email must be a valid email format"
    }),
    otp:Joi.string().trim().length(6).required().messages({
        "any.required": "OTP is required",
        "any.empty": "OTP cannot be empty",
        "string.length":"OTP must be 6 characters"
    })
    })

    const { error } = schema.validate(req.body);
  
  if (error) {
   return res.status(400).json({
      message: error.details[0].message
    })
  }

  next();
}

const loginValidation = (req,res,next)=>{
    const schema = Joi.object({
    email:Joi.string().email().trim().required().messages({
    "any.required": "Email is required",
    "string.empty": "Email cannot be empty",
    "string.email": "Email must be a valid email format"
    }), 
    password: Joi.string().max(8).min(8).required().messages({
    "any.required":"Password is required",
    "any.empty":"Password cannot be empty",
    "string.max":"Password must be at least 8 characters",
     "string.min":"Password must be 8 character long"
    }) 
    })

  const { error } = schema.validate(req.body);
  
  if (error) {
   return res.status(400).json({
      message: error.details[0].message
    })
  }

  next();
}

const forgotPassValidation = (req,res,next)=>{
    const schema = Joi.object({
    email:Joi.string().email().trim().required().messages({
    "any.required": "Email is required",
    "string.empty": "Email cannot be empty",
    "string.email": "Email must be a valid email format"
    }), 
    otp:Joi.string().trim().length(6).required().messages({
    "any.required": "OTP is required",
    "any.empty": "OTP cannot be empty",
    "string.length":"OTP must be 6 characters"
    })
    })

  const { error } = schema.validate(req.body);
  
  if (error) {
   return res.status(400).json({
      message: error.details[0].message
    })
  }

  next();
}

const resetPassValidation = (req,res,next)=>{
    const schema = Joi.object({
    email:Joi.string().email().trim().required().messages({
    "any.required": "Email is required",
    "string.empty": "Email cannot be empty",
    "string.email": "Email must be a valid email format"
    }),
    otp:Joi.string().trim().length(6).required().messages({
    "any.required": "OTP is required",
    "string.empty": "OTP cannot be empty",
    "string.length":"OTP must be 6 characters"
    }),
    newPassword: Joi.string().min(8).required().messages({
    "any.required":"New password is required",
    "string.empty":"New password cannot be empty",
    "string.min":"New password must be at least 8 characters"
    }),
    confirmPassword: Joi.string().valid(Joi.ref('newPassword')).required().messages({
    "any.required":"Confirm password is required",
    "string.empty":"Confirm password cannot be empty",
    "any.only":"Password is not same as confirmPassword"
    })
    
    })
    const { error } = schema.validate(req.body);
  
  if (error) {
   return res.status(400).json({
      message: error.details[0].message
    })
  }

  next();
}

const updateValidation = (req,res,next)=> {
    const schema = Joi.object({
    phoneNumber: Joi.string().trim().pattern(new RegExp('^[0-9]{10,15}$')).optional().messages({
    "string.empty": "Phone number cannot be empty",
    "string.pattern.base": "Phone number must contain 10 to 15 digits only."
  }),
  Gender: Joi.string().trim().optional().messages({
    "string.empty": "Gender cannot be empty"
    }),
    DateofBirth: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .optional()
    .messages({
      'any.required': 'DateofBirth is required',
      'string.empty': 'DateofBirth must not be empty',
      'string.pattern.base': 'DateofBirth must be in YYYY-MM-DD format, for example 2026-11-10',
    }),
})
}

module.exports={
    userValidation,
    verifyValidation,
    loginValidation,
    forgotPassValidation,
    resetPassValidation,
    updateValidation
}