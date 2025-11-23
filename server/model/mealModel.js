const {  mongoose } = require("mongoose");

const mealSchema = new mongoose.Schema({

    name :{
        type:String,
        required:true
    },
    description :{
        type:String,
        required:true
    },
    isVeg:{
        type:Boolean,
        required:true
    },
    image:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        default:10,
        required:true
    },
    isActive:{
        type:Boolean,
        required:true,
        default:true,
    },

},{
    timestamps:true
})

module.exports = mongoose.model("meal",mealSchema)