const cookieParser = require("cookie-parser")
// require('dotenv').config()
const express=require("express")
const authRouter=require('./routes/auth.routes')
const musicRouter=require('./routes/music.routes')

const app =express()
app.use(cookieParser())
app.use(express.urlencoded({ extended: true }));
app.use(express.json())
app.use('/api/auth',authRouter)
app.use('/api/music',musicRouter)


module.exports=app