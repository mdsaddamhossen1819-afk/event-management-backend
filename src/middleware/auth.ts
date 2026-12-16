import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken"



const auth = async(req:Request,res:Response,next:NextFunction)=>{
   try{
     const authHeader = req.headers.authorization;
     
    if(!authHeader){
        return res.status(401).json({
        success: false,
        message: "You are not authorized!", 
        })
    }

    const decoded = jwt.verify(authHeader,
        process.env.JWT_SECRET as string
    ) as {
        id:number;
        role:"attendee" | "organizer"    }

   

    req.user = decoded;

    next();

   }catch(error){
      return res.status(401).json({
      success: false,
      message: "Invalid or expired token!",
    });

   }

}
export default auth;