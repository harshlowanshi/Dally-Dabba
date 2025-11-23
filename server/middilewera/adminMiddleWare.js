const jwt = require("jsonwebtoken")
const User = require("../model/userModel")

const adminProtect  = async(req ,res ,next )=>{
if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
    let token

    try {
token = req.headers.authorization.split(" ")[1]
const  decode = jwt.verify(token,process.env.JWT_SECRET)
req.user = await User.findById(decode.id).select("-password")


next()

    } catch (error) {
        res.status(401)
    throw new Error("Invalid Request : unauthorised")

    }

}else{
    res.status(401)
    throw new Error("Invalid Request : unauthorised")
}
}

module.exports = adminProtect 
 