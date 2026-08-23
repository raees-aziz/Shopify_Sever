const express=require('express')
const {createMusic}=require('../controllers/music.controller')
const router = express.Router()
const multer = require('multer')

const upload = multer({
    storage:multer.memoryStorage()
})

router.post('/upload',upload.single("music"),createMusic)

module.exports=router;