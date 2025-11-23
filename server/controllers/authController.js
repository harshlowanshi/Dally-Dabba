const  User = require("../model/userModel")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const registerUser = async(req, res)=>{

const { name ,email,phone,password }=req.body

// check all filed are filed or not

if(!name|| !email|| !phone|| !password){
    res.status(400)
    throw new Error("Please Fill All Details")
}

//check phone numbars
if(phone.length !== 10){
    res.status(400)
    throw new Error("invalid phone numbar")
}

//check password length more them 8 charcter
if(password.length < 8){
    res.status(400)
    throw new Error("password length must be 8 character long !!")
}
 
// check if user already exist
const userExist = await User.findOne({email:email})
const userPhone = await User.findOne({phone:phone})

if(userExist || userPhone){
    res.status(400)
    throw new Error("User already Exist..!!")
}

// hash password 
const salt = await bcrypt.genSalt(10)
const hashedPassword = await bcrypt.hash(password, salt)

//user created!!
const user = await User.create({
 name,
 email,
 phone,
 password:hashedPassword,
})

if(!user){
    res.status(400)
    throw new Error("user not created !!")
}

res.status(201).json({
    name: user.name,
    email: user.email,
    phone: user.phone,
    isAdmin: user.isAdmin,
    token : genrateToken(user._id)
})


   
}




const loginUser =async(req,res)=>{
const { email,password }=req.body

// check all filed are filed or not

if(!email || !password){
    res.status(400)
    throw new Error("Please Fill All Details")
}

// find if  user Exist
const  user = await User.findOne({email})

if(user && await bcrypt.compare(password,user.password)){
res.status(200).json({
    name: user.name,
    email: user.email,
    phone: user.phone,
    isAdmin: user.isAdmin,
    token : genrateToken(user._id)
})
}else{
    res.status(400)
    throw new Error("Invild Credentials")
} 
}

// privateCantroller  

const privateController  =  (req ,res )=>{

  res.json(
res.user  
)
}


// genrate token
const genrateToken =(id)=>{
    return jwt.sign({id}, process.env.JWT_SECRET,{
        expiresIn: "30d"
    })
}

module.exports={registerUser,loginUser,privateController}