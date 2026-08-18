const usermodel=require('../models/user.model')
const jwt=require('jsonwebtoken')
const bcrypt = require('bcrypt');
async function registerUser(req,res){
try {
    //
    const {username,email,password,role}=req.body
    const isUserAlreadyExist = await usermodel.findOne({
        $or:[{username},{email}]
    })


    // condition for checking user
    if(isUserAlreadyExist){
        return res.status(409).json({message:"User Already Exist"})
    }


    // hashing the password
    const hash =await  bcrypt.hash(password,10)



    // Usermodel or User create
    const user=await usermodel.create({username,email,password:hash,role})

    // json webtoken
    const token = jwt.sign({
        id:user._id,
        role:user.role
    },process.env.JWT_SECRET)

    res.cookie('token',token);

    return res.status(201).json({message:'User Created'})

} catch (error) {
    console.error('error in register function', error.message )
}
}


module.exports={registerUser}