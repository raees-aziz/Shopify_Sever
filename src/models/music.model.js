const mongoose=require('mongoose')

const {Schema,model}=mongoose

const musicScheme= new Schema({
    uri:{
        type:String,
        require:true
    },
    title:{
        type:String,
        require:true
    },
    artist:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        require:true,
    }
})

const musicModel = model('music',musicScheme)
module.exports=musicModel;