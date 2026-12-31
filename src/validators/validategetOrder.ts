import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError.js";

function readPositiveInteger(value: unknown, name: string): number {
  if (typeof value !== "string" || !/^\d+$/.test(value)) {
    throw new AppError(`${name} must be a positive integer.`, 400);
  }

  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed <= 0) {
    throw new AppError(`${name} must be a positive integer.`, 400);
  }

  return parsed;
}

export function validateGetOrder(
  req: Request,
  _res: Response,
  next: NextFunction,
) {
  if (req.query.limit !== undefined) {
    const limit = readPositiveInteger(req.query.limit, "limit");
    if (limit > 100) {
      throw new AppError("limit must not exceed 100.", 400);
    }
  }

  if (req.query.page !== undefined) {
    readPositiveInteger(req.query.page, "page");
  }

  return next();
}
