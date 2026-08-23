const musicModel = require('../models/music.model')
const {uploadFile}=require('../service/storage.service')
const jwt = require('jsonwebtoken')

async function createMusic (req,res){

    const token = req.cookies.token
    if(!token) return res.status(401).json({message:'Unauthorized Token'})
    
    try {
        const decoded=jwt.verify(token,process.env.JWT_SECRET)
        console.log(decoded)

        if(decoded.role!=='artist') return res.status(403).json({message:"You Don't have Access to create music"})
   

    const {title}=req.body;
    const file=req.file;

    if(!file) return res.status(400).json({message: 'No file uploaded'});
    const result = await uploadFile(file.buffer.toString('base64'));

    const music = await musicModel.create({
        uri:result.url,
        title,
        artist:decoded.id
    })
    return res.status(201).json({musciCreated:music})
} 
    
    catch (error) {
        console.log(error)
        return res.status(401).json({message:'Unauthorized'})
    }
}

module.exports={createMusic}