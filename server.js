const app = require('./src/app.js')
const DBConnected=require('./src/database/db.js')
require('dotenv').config()

DBConnected()

app.listen(3000,()=>{
    console.log("Server Start In this Port 3000")
})