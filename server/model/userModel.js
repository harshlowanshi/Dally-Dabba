const {  mongoose } = require("mongoose");

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Please Enter Your Name "]
    },
    email:{
        type:String,
        unique:true,
        required:[true,"Please Enter Your Email "]
    },
    phone:{
        type:String,
        unique:true,
        required:[true,"Please Enter Your phone "]
    },
    password:{
        type:String,
        required:[true,"Please Enter Your Password "]
    },
    isAdmin:{
        type:Boolean,
        required:true,
        default:false
    }

},{
timestamps:true
})

module.exports= mongoose.model("user",userSchema)