const user = require("../model/userModel")
const Meal = require("../model/mealModel")
const Order = require("../model/orderModel")
const Rating = require("../model/ratingModel")

const addMeal=async(req,res)=>{
    
    const {name , description , isVeg , image ,price}= req.body

    if(!name || !description || !isVeg || !image  || !price){
    res.status(400)
    throw new Error("please fill all detials")

    }

    const newMeal = await Meal.create({
        name,
        description,
        isVeg,
        image,
        price
    })

    if(!newMeal){
        res.status(400)
        throw new Error("meat not created")
    }

    res.status(201).json(newMeal)


}


const updateMeal=async(req,res)=>{

    const updateMeal = await Meal.findByIdAndUpdate(req.params.mid,req.body,{ new: true})

    if(!updateMeal){
        res.status(400)
        throw new Error("meal not updated")

    }

    res.status(200).json(updateMeal)
}



const removeMeal=async(req,res)=>{

    await Meal.findByIdAndDelete(req.params.mid)

    res.status(200).json({
        _id : req.params.mid,
        message : "meal deleted success!"
    })
}

const viewUser=async(req,res)=>{
    const users = await user.find()
    if(!users){
        res.status(404)
        throw new Error("user's are not found")
    }

    res.status(200).json(users)
    
}

const viewRating=async(req,res)=>{

  const  rating = await Rating.find().populate("user").populate("meal")
  if(!rating){
    res.status(404)
    throw new Error("rating not found ")
  }

  res.status(200).json(rating)
}

const viewAllOrder=async(req,res)=>{

    const order = await Order.find().populate("user").populate("meal")

    if(!order){
        res.status(404)
        throw new Error("order not found!")

    }

    res.status(200).json(order)

}

const updatedOrder=async(req,res)=>{

    const orderExist = await Order.findById(req.params.oid)

    if(!orderExist){
        res.status(404)
        throw new Error("order not found")      
    }

    const updateOrder = await Order.findByIdAndUpdate(req.params.oid , req.body, {new:true})

    res.status(200).json(updateOrder)

}

module.exports={addMeal,updateMeal,removeMeal,viewUser,viewRating,viewAllOrder,updatedOrder}