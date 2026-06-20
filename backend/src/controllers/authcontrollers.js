import { User } from "../models/profilemodel.js"
import jwt from 'jsonwebtoken'
import updateStreak from "../utils/streakcounter.js"
import { generateRefreshToken } from "../utils/refreshtoken.js"
import { setRefreshToken } from "../utils/refreshtoken.js"
// this controls the whole logic 
const registeruser = async (req, res) => {
    try{
  const {name, email, password, cfhandle} = req.body

  if(!name || !email || !password || !cfhandle){
    return res.status(400).json({ message: "All fields are imp"})
  }

  // Validate password strength
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  if(!passwordRegex.test(password)){
    return res.status(400).json({message: "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character"})
  }

  const existing = await User.findOne({email: email.toLowerCase()}) // email provided during reg
  if(existing){
    return res.status(400).json({message: "user exists", existing})
  }

  // if above problems are not there 
  //creates the user according to the model stored in User
  const user = await User.create({
    name,
    email: email.toLowerCase(),
    password,
    cfhandle,
    loggedin: false
  })
  const jwttoken = jwt.sign({id: user._id}, process.env.SECRET_STR,{ 
        expiresIn: process.env.expiresin
    })
  const refreshToken = await generateRefreshToken(user._id) // generate refresh token for the user and store it in the database

  user.refreshToken = refreshToken

  await setRefreshToken(refreshToken, res)

  await user.save() // save the refresh token in the database for future use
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
        expiresIn: process.env.expiresin
    })
    res.status(200).json({
      message: "user logged in",
      user: {id: user._id, email: user.email, username: user.username}, 
      jwttoken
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

  if(!user) return res.status(400).json({
    message: "login first"
  })

  // destroy the refreshtoken 

  const refreshtoken = res.cookie.refreshToken

   if(refreshToken){

  await User.findOneAndUpdate(

   {
    refreshToken
   },

   {
    refreshToken: null// session end -> new tokens after login or reredgister
   }
  );
 }

 // remove from cookies
 res.clearCookie('refreshToken')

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

