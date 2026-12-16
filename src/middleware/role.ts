
import type { NextFunction, Request, Response } from "express";
import type { Role } from "../types";

const authRole = (...roles: Role[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "You don't have permission!",
      });
    }

    next();
  };
};

export default authRole;
