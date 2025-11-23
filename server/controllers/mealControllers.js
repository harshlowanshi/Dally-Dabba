const Meal = require("../model/mealModel")

const getMeals = async(req , res)=>{
   
    const meals = await Meal.find()
    // console.log(meals)

    if(!meals){
        res.status(404)
        throw new Error("meals not found")
    }

    res.status(200).json(meals)
}


const getMeal = async(req , res)=>{
    const meal = await Meal.findById(req.params.mid)

    if(!meal){
        res.status(404)
        throw new Error("meals not found")
    }

    res.status(200).json(meal)
}


module.exports= {getMeal ,getMeals} 