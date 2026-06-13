import jwt from 'jsonwebtoken'

import { User } from '../models/profilemodel.js'

import util from 'util'
export const refreshaccesstoken = async(req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken;
        if(!refreshToken) {
            return res.status(401).json({ message: "No refresh token provided" });
        }

        const token = await util.promisify(jwt.verify(refreshToken, process.env.refresh_secret));

        const user = await User.findById(token.id);

        if(!user){
            return res.status(401).json({ message: "Invalid refresh token" });
        }

        if(user.refreshToken !== refreshToken) {
            return res.status(401).json({message: 'invalid token'})
        }
          const accesstoken = jwt.sign({id: user._id}, process.env.SECRET_STR,{ 
                expiry: process.env.expiresin
            })
        return res.status(200).json({
            accesstoken
        })
        

    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
}