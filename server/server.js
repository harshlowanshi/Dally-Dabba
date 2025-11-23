const express = require("express")
const connectDB = require("./config/dbConfig")
const errorHandler = require("./middilewera/errorHandler")
 
require("dotenv").config()

const app = express()

const PORT = process.env.PORT || 3000
// db connetion

connectDB()

// body parser
app.use(express.json())
app.use(express.urlencoded({extends:true}))

// Default route

app.get("/" ,( req,res ) => {
res.json({
    msg : "WELCOME TO DALIY DABBA API !"
})
})

// auth routes

app.use("/api/auth",require("./routers/authRoutes"))

//Admin routes
app.use("/api/admin",require("./routers/adminRoutes"))

//meal routes
app.use("/api/meal",require("./routers/mealRoutes"))

// order routes
app.use("/api/order",require("./routers/orderRoutes"))

//rating routes
app.use("/api/rating",require("./routers/ratingRoutes"))


//error handler 
app.use(errorHandler)

app.listen(PORT,()=>{
    console.log(`server is running at port : ${PORT}`)
})