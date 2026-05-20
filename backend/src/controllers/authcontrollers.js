import { User } from "../models/profilemodel.js"
import jwt from 'jsonwebtoken'
import updateStreak from "../utils/streakcounter.js"
// this controls the whole logic 
const registeruser = async (req, res) => {
    try{
  const {username, email, password} = req.body

  if(!username || !email || !password){
    return res.status(400).json({ message: "All fields are imp"})
  }

  const existing = await User.findOne({email: email.toLowerCase()}) // email provided during reg
  if(existing){
    return res.status(400).json({message: "user exists"})
  }

  // if above problems are not there 
  //creates the user according to the model stored in User
  const user = await User.create({
    username,
    email: email.toLowerCase(),
    password,
    loggedin: false
  })
  const jwttoken = jwt.sign({id: user._id}, process.env.SECRET_STR,{ 
        expiry: process.env.expiresin
    })
  res.status(201).json({
    user: {id: user._id, email: user.email, username: user.username, jwttoken}
  })
    }
    catch(error){
res.status(500).json({message: "internal error", error: error.message });
    }
}


// login functionality
const loginuser = async(req,res) =>{
  try {

    // check if the user already exists
    const {email,password} = req.body
    //filter exist or not
    const user = await User.findOne({
      email: email.toLowerCase()
    })
 
    if(!user) return res.status(400).json({
      message: "user not found"
    })

    // if password incorrect or correct 
    const ismatch = await user.comparePassword(password)

    if(!ismatch) return res.status(400).json({
      message: "invalid credentials"
    })
    const jwttoken = jwt.sign({id: user._id}, process.env.SECRET_STR,{ 
        expiry: process.env.expiresin
    })
    res.status(200).json({
      message: "user logged in",
      user: {id: user._id, email: user.email, username: user.username}
    })

  } catch (error) {
    res.status(500).json({message: "internal server error", error: error.message})
  }
}

// logout functionality
const logoutuser = async (req,res) =>{
try {
  const {email} = req.body

  const user = await User.findOne({
    email
  })

  if(!user) res.status(400).json({
    message: "login first"
  })

  res.status(400).json({
    message: "logged out"
  })
} catch (error) {
 res.status(500).json({
  message: "internal server error"
 })
}
}
export {registeruser, loginuser, logoutuser}

