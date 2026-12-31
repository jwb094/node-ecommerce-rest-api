import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError.js";

export function validateStockCount(
  req: Request,
  _res: Response,
  next: NextFunction,
) {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    throw new AppError("Request body must be an object.", 400);
  }

  if (
    typeof req.body.quantity !== "number" ||
    !Number.isSafeInteger(req.body.quantity) ||
    req.body.quantity === 0
  ) {
    throw new AppError("Quantity must be a non-zero safe integer.", 400);
  }

  return next();
}