const Meal = require("../model/mealModel")
const Order = require("../model/orderModel")



const addOrder = async(req,res )=>{

const  meal = await Meal.findById(req.params.mid)

if(!meal){
    res.status(400)
    throw new Error( "invild meal")
}

const newOrder = await Order.create({
    user : req.user._id,
    meal : meal._id,
    status : "pending"
})

if(!newOrder){
    res.status(400)
    throw new Error("Order not created")

}

res.status(201).json(newOrder)

}

const updataOrder = async(req,res )=>{

    const orderExist = Order.findById(req.params._id)
    
    if(!orderExist.status === "deliverd"){
        res.status(401)
        throw new Error("order cannot cancelled after Deliverd ")

    }

    const updata = await  Order.findByIdAndUpdate(req.params.oid,{status:"cancelled"},{new:true})
   
    res.status(200).json(updata)

}
const getOrder = async(req,res )=>{

    const order = await Order.findById(req.params.oid).populate("user").populate("meal")

    if(!order){
        res.status(404)
        throw new Error("order not found")
    }

    res.status(202).json(order)

}

const getMyOrders = async(req,res )=>{

    const order = await Order.find({user : req.user._id}).populate("user").populate("meal")

    if(!order){
        res.status(404)
        throw new Error("order not found")
    }

    res.status(202).json(order)
}

module.exports={addOrder,updataOrder,getOrder,getMyOrders,}