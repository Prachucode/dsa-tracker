import jwt from 'jsonwebtoken'

import { User } from '../models/profilemodel.js'

export const refreshaccesstoken = async(req, res, next) => {
    if(req.user) return next()
    console.log('refresh middleware')
    try {
        const refreshToken = req.cookies.refreshToken;
        if(!refreshToken) {
            return res.status(401).json({ message: "Session expired, login again" });
        }

        const token = jwt.verify(refreshToken, process.env.refresh_secret);
       
        const user = await User.findById(token.id);
        if (!user) {
            return res.status(401).json({ message: "Invalid refresh token" });
        }

        if (user.refreshToken !== refreshToken) {
            return res.status(401).json({ message: "Invalid refresh token" });
        }

        const accesstoken = jwt.sign({ id: user._id }, process.env.secret_str, {
            expiresIn: process.env.expiresin,
        });
        console.log(accesstoken)
        req.user = { id: user._id };
        res.setHeader("Authorization", `Bearer ${accesstoken}`); //-> this doesnot fit in the system
        return next();

    } catch (error) {
        res.status(401).json({ message: "Internal server error", error: error.message });
    }
}