const express = require("express")
const { registerUser, loginUser,  privateController } = require("../controllers/authController")
const protect = require("../middilewera/authMiddleWera")

const router = express()

router.post( "/register",registerUser )
router.post( "/login",loginUser )
router.post( "/private",protect, privateController )

module.exports = router