import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import dotenv from 'dotenv';
dotenv.config();

export interface AuthRequest extends Request {
  user?: string | JwtPayload;
}

export const authMiddleWare = async (req:AuthRequest,res:Response,next:NextFunction)=>{
   const token = req.cookies.token;
   if(!token) return res.status(401).json({
    success:false,
    message:"unauthorised user"
   });
   try{
    const decoded = jwt.verify(token,process.env.JWT_SECRET_KEY!);
    req.user = decoded;
    next();
   }catch(error){
     return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
   }
}