// generate refresh token and set it in the cookie

import jwt from 'jsonwebtoken'

export const generateRefreshToken = async(userId) => {
    return jwt.sign({ id: userId }, process.env.refresh_secret, {
        expiresIn: '7d' // refresh token expires in 7 days
    });
    
}

// set the refresh token in the cookie
export const setRefreshToken = async(refreshToken, res) => {
    res.cookie('refreshToken', refreshToken, {
        httpOnly: true, // to prevent client side js from accessing the cookie
        secure: process.env.NODE_ENV === 'production', // set secure flag in production to send cookie only over https
        sameSite: 'strict', // to prevent CSRF attacks
        maxAge: 7 * 24 * 60 * 60 * 1000 // cookie expires in 7 days
    });
}

// next we will create a route with middleware => generated jwt token verify with database stored refresh token and cookie stored refresh token 