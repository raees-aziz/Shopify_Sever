// require('dotenv').config()
const {ImageKit}=require('@imagekit/nodejs')


const ImageKitClient = new ImageKit({
    privateKey:process.env.PRIVATE_KEY,
})

async function uploadFile(file){
    const result =await ImageKitClient.files.upload({
        file,
        fileName:"music_"+Date.now(),
        folder:"Shopify_Server/Music"
    })
    return result
}

module.exports={uploadFile}