require('node:dns').setServers(['8.8.8.8', '1.1.1.1']);
const express = require('express')
require('dotenv').config()
 require('./database/database')
const PORT = process.env.PORT
const userRouter = require('./Routes/userRoutes')
const app = express()

app.use(express.json())
app.use(userRouter)



app.listen(PORT, ()=> {
    console.log(`Server is running on PORT: ${PORT}`)
})