const mongoose = require('mongoose')

async function DBConnected(){
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log("mongodb Connected")
    console.log("Connected to database:", mongoose.connection.name)
  } catch (error) {
    console.error("error in Mongodb", error.message)
  }
}

module.exports = DBConnected