import jwt from "jsonwebtoken";
import {User} from "../models/User.models.js"

const verifyToken = async(req, res, next)=>{
    try{
        //1. get token from request header
        const authHeader = req.headers.authorization;

        if(!authHeader || !authHeader.startsWith("Bearer")){
            return res.status(401).json({
                success:false,
                message:"Access denied Token required."
            });
        }

        const token = authHeader.split(" ")[1];

        //2.Verify JWT token
        const decoded= jwt.verify(token, process.env.JWT_SECRET);

        //3.Find user in database
        const user= await User.findById(decoded.id).select("-password");

        if(!user){
            return res.status(401).json({
                success:false,
                message:"User not found",
            });
        }

        //4.Attach user to request
        req.user = user;

        //5. Move to next middleware/controller
        next();


    } catch(error){
        return res.status(401).json({
            succcess:false,
            message:"Invalid or expired token",
        });
    }
};

export default verifyToken;