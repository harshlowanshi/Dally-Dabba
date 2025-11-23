// const jwt = require("jsonwebtoken")
// const User = require("../model/userModel")

// const protect  = async(req ,res ,next )=>{
// if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
//     let token

//     try {
// token = req.headers.authorization.split(" ")[1]
// const  decode = jwt.verify(token,process.env.JWT_SECRET)
// req.user = await User.findById(decode.id).select("-password")


// next()

//     } catch (error) {
//         res.status(401)
//     throw new Error("Invalid Request : unauthorised")

//     }

// }else{
//     res.status(401)
//     throw new Error("Invalid Request : unauthorised")
// }
// }

// module.exports = protect 


// authMiddleware.js
const jwt = require("jsonwebtoken")
const User = require("../model/userModel")

const protect = async (req, res, next) => {
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      const token = req.headers.authorization.split(" ")[1]
      const decoded = jwt.verify(token, process.env.JWT_SECRET)

      // ✅ sahi jagah req.user me set karo
      req.user = await User.findById(decoded.id).select("-password")

      if (!req.user) {
        res.status(401)
        throw new Error("User not found")
      }

      next()
    } catch (error) {
      res.status(401)
      throw new Error("Invalid Request: unauthorized")
    }
  } else {
    res.status(401)
    throw new Error("Invalid Request: unauthorized")
  }
}

module.exports = protect
