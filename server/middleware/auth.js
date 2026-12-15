import jwt from "jsonwebtoken";
import {User} from "./models/user.js";

export async function requiredAuth(req,res,next){
    try{
        const token = req.cookies?.token;
        if(!token){
            return res.status(401).json({
                error: "Authentication requied"
            });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const user = await User.findById(decoded.userId)
                    .select("-passwordHash")
                    .lean()
    
        if(!user){
            return res.status(401).json({error: "User not found"});
        }
        req.user = user;
        next();
    }catch(err){
        return res.status(401).json({error: "Invalid or expired token"});
    }
}