const cookieParser = require("cookie-parser")
// require('dotenv').config()
const express=require("express")
const authRouter=require('./routes/auth.routes')

const app =express()
app.use(cookieParser())
app.use(express.urlencoded({ extended: true }));
app.use(express.json())
app.use('/api/auth',authRouter)


module.exports=app