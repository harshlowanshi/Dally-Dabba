const {  mongoose, model } = require("mongoose");

const orderSchema= new  mongoose.Schema({
user:{
    type : mongoose.Schema.Types.ObjectId,
    ref:"user",
    required : true
},
meal:{
    type : mongoose.Schema.Types.ObjectId,
    ref:"meal",
    required : true
},
status:{
    type : String,
    enum : [ "pending", "deliverd","cancelled"],
    default:"pending",
    required: true
},

},{
    timestamps:true
}) 


module.exports = mongoose.model("Order",orderSchema)