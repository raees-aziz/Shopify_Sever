const {ImageKit}=require('@imagekit/nodejs')

const ImageKitClient = new ImageKit({
    privateKey:"private_rOlS1VN6x/962nXX28nPPD9nN0M=",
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