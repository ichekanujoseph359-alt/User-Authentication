const mongoose = require('mongoose')
const URI = process.env.MONGODB_URI
const connect = mongoose.connect(URI)
.then(()=> {
    console.log('database connected successfully')
}).catch((err)=> {
    console.log(err.message)
})

module.exports = connect