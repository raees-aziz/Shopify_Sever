const jwt =require('jsonwebtoken')

async function checkAuth (req,res,next){
    const token=req.cookies.token
}