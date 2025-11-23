const User = require("../model/userModel")
const Meal = require("../model/mealModel")
const Rating = require("../model/ratingModel")

const addRating = async(req,res)=>{

    const {text,rating}=req.body
//fill all details
    if(!text || !rating){
        res.status(401)
        throw new Error("please fill all Details")

    }


    //find user 
  const user = await User.findById(req.user._id)
  if(!user){
    res.status(404)
    res.json("user not found")
  }


  //find meal 
  const meal = await Meal.findById(req.params.mid)
  if(!meal){
    res.status(404)
    res.json("meal not found")
  }
  

    const newRating = await Rating.create({user:user._id,meal:meal._id,text,rating})

    if(!newRating){
        res.status(400)
        throw new Error("rating not created")
    }

    res.status(200).json(newRating)
    
}

const getRatings =async(req ,res)=>{

     const meal = await Meal.findById(req.params.mid)
  if(!meal){
    res.status(404)
    res.json("meal not found")
  }

  const  rating = await Rating.find({meal:req.params.mid}).populate("meal").populate("user")
  if(!rating){
    res.status(404)
    throw new Error("rating not found ")
  }

  res.status(200).json(rating)
}

module.exports={addRating,getRatings}