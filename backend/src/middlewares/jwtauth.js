import jwt from 'jsonwebtoken'
import util from 'util'
import {Problem} from '../models/problemmodel.js'
const protect = async(req, res, next) => {

    // get the token from the header part for validation
    // authorization is a custom header needed for protecting routes 
    const testtoken = req.headers.authorization
    let token;
    if(testtoken && testtoken.startsWith('bearer')){
        token = testtoken.split(' ')[1];
    }
    //check if token exist or not
    if(!token){
        return res.status(400).json({message: 'Log in first'})
    }
    const decode = await util.promisify(jwt.verify(token, process.env.secret_str))

    // decode contains payload 
    const problem = await Problem.findById(decodetoken.id)
    
    // validating the token
    if(!problem) return res.status(400).json({message: 'user doesnot exist'})
    
    //if every parameter is working 
    next();
}

export default protect