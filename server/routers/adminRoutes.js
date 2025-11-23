const express = require("express")
const { addMeal, updateMeal, removeMeal, viewUser, viewRating, viewAllOrder, updatedOrder,   } = require("../controllers/adminController")
const admin = require("../middilewera/adminMiddleWare")
const route = express.Router()

route.post("/add-meal", admin, addMeal)
route.put("/updata-meal/:mid", admin, updateMeal)
route.delete("/remove-meal/:mid", admin, removeMeal)

route.get("/view-users", admin, viewUser)
route.get("/view-rating", admin, viewRating)
route.get("/view-orders", admin, viewAllOrder)

route.put("/update-order/:oid", admin, updatedOrder )

module.exports=route