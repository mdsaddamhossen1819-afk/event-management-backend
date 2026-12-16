import type { NextFunction, Request, Response } from "express";
import { eventService } from "./event.service";

const createEvent = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Check authenticated user
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "You are not authorized!",
      });
    }

    // Call service function
    const result = await eventService.createEvent(
      req.body,
      req.user.id
    );

    // Send response
    res.status(201).json({
      success: true,
      message: "Event created successfully!",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getAllEvents = async(req:Request,res:Response,next:NextFunction)=>{
   try{
     const result = await eventService.getAllEvents();

    res.status(200).json({
        success:true,
        message:"Event retrieved successfully",
        data:result
    })

   }catch(error){
    next(error)
   }
}

const getsingleEvent = async(req:Request,res:Response,next:NextFunction)=>{
    const id = Number(req.params.id)

    const result =await eventService.getsingleEvent(id);

    if(!result){
        res.status(404).json({
            success:false,
            message:"Event not found"
        })
    }
     res.status(200).json({
            success:true,
            message:"Event retrieved successfully! ",
            data:result,
        })

}
export const eventController = {
  createEvent,
  getAllEvents,
  getsingleEvent
};