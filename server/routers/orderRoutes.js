const express = require("express")
const { getOrder, getMyOrders, updataOrder, addOrder } = require("../controllers/orderControllers")
const protect = require("../middilewera/authMiddleWera")


const route = express.Router()

 route.get("/:oid",protect,getOrder)
 route.get("/all/my-order",protect,getMyOrders)
 route.post("/create-order/:mid",protect,addOrder)
 route.put("/:oid",protect,updataOrder)

module.exports=route