const {  mongoose } = require("mongoose");

const ratingSchame= mongoose.Schema({
user:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"user",
    require:true
},
meal:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"meal",
    require:true
},
order:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"Order",
    require:true
},
text:{
    type:String,
    require:true
},
rating:{
    type:Number,
    default:5,
        require:true
}

},{
    timestamps:true
})


module.exports= mongoose.model("Rating",ratingSchame)