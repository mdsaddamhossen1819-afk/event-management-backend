import type { Request, Response } from "express";
import { authService } from "./auth.service";

const signup = async (req: Request, res: Response) => {
  try {
    const result = await authService.signup(req.body);

    res.status(201).json({
      success: true,
      message: "User registered successfully!",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong!",
    });
  }
};



const login = async (req: Request, res: Response) => {
  try {
    const result = await authService.login(req.body);

    res.status(200).json({
      success: true,
      message: "Login successful!",
      data: result,
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message:error instanceof Error
    ? error.message
    : "Something went wrong!",
    });
  }
};

export const authController = {
    login,
    signup
}