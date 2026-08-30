const mongoose = require('mongoose')

const {Schema,model}=mongoose

const albumScheme = new Schema({
    title:{
        type:String,
        required:true,
    },
    musics:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"music",
        // require:true
    }],
    artist:{
         type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        require:true,
    }

})

const albumModel = model('album',albumScheme)

module.exports=albumModel