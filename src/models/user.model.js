const mongoose=require('mongoose')
const { defaultConfiguration } = require('../app')

const {Schema,model}=mongoose

const userScheme=new Schema({
    username:{
        type:String,
        require:true,
        unique:true,
    },
    email:{
        type:String,
        require:true,
        unique:true,
    },
    password:{
        type:String,
        require:true,
    },
    role:{
        type:String,
        enum:['user','artist'],
        default:'user'
    }
})

const usermodel = model("user",userScheme)
module.exports = usermodel;