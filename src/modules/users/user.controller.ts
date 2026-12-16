import type { Request, Response } from "express";
import { userService } from "./user.service";

const createUser = async (req: Request, res: Response) => {
    try {
        const result = await userService.createUser(req.body);

        res.status(201).json({
            success: true,
            message: "User created successfully!",
            data: result,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error instanceof Error ? error.message : "Something went wrong!",
        });
    }
};


const getAllUser = async(req:Request,res:Response)=>{
   try{
     const result = await userService.getAllUser();

     res.status(200).json({
            success: true,
            message: "Users retrieved successfully!",
            data: result,
        });
   }catch(error){
     res.status(500).json({
            success: false,
            message: "Failed to retrieve users!",
        });

   }
}

export const userController = {
    createUser,
    getAllUser
};