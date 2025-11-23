const express = require("express")
const { addRating, getRatings } = require("../controllers/ratingControllers")
const protect = require("../middilewera/authMiddleWera")

const route = express.Router()

route.post("/:mid",protect ,addRating)
route.get("/:mid" ,protect, getRatings )

module.exports=route