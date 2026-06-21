import jwt from 'jsonwebtoken'
import util from 'util'
import {Problem} from '../models/problemmodel.js'
import { User } from '../models/profilemodel.js'
export const protect = async (req, res, next) => {
  const testtoken = req.headers.authorization;
  let token;
  if (testtoken && testtoken.startsWith("Bearer")) {
    token = testtoken.split(" ")[1];
  }

  if (!token) {
    return next();
  }

  try {
    const decode = jwt.verify(token, process.env.secret_str);
    
    req.user = {
      id: decode.id
    };
  } catch (error) {
     console.log(error.message)
  }

  next()
}

export default protect