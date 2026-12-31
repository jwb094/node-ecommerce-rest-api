import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError.js";

/** authorizeRole implementation.
 * @param roles - Function input.
 */
export function authorizeRole(...roles: ("customer" | "admin")[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    // Permission check goes here
    if(!req.user){
        return next(new AppError("You do not have permission to access this resource.",401));
    }
    if(!roles.includes(req.user.role)){
        return next(new AppError("invalid user details",403));
    }

    return next();
  };
}
