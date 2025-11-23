const mongoose = require("mongoose")

const connectDB= async()=>{
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL)
        console.log(`DB connection successfull ${conn.connection.name}`)

    } catch (error) {
        console.log(`DB connection fail ${error.message}`)
    }
}

module.exports= connectDB