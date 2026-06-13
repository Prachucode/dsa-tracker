import { redis } from "../config/redis.js";

export const redistest = async(req,res)=> {
    try {
        await redis.set(
            "name", "prachurya"
        )
        const data = await redis.get("name")

        if(!data) return res.status(404).json({message: "no data found"})

        res.status(201).json({success: true});
    } catch (error) {
        return res.status(500).json({message: error.message})
    }
}