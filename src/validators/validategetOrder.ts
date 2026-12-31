import type { Request, Response, NextFunction } from "express";
import { ORDER_STATUSES } from "../types/order.types.js";
import { AppError } from "../utils/AppError.js";

/** readPositiveInteger implementation.
 * @param value - Function input.
 * @param name - Function input.
 */
function readPositiveInteger(value: unknown, name: string): number {
  // Reject non-integer query values before converting them to numbers.
  if (typeof value !== "string" || !/^\d+$/.test(value)) {
    throw new AppError(`${name} must be a positive integer.`, 400);
  }

  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed <= 0) {
    throw new AppError(`${name} must be a positive integer.`, 400);
  }

  return parsed;
}

/** validateGetOrder implementation.
 * @param req - Function input.
 * @param _res - Function input.
 * @param next - Function input.
 */
export function validateGetOrder(
  req: Request,
  _res: Response,
  next: NextFunction,
) {
  if (req.query.status !== undefined) {
    if (typeof req.query.status !== "string") {
      throw new AppError("status must be a string.", 400);
    }

    if (!ORDER_STATUSES.has(req.query.status)) {
      throw new AppError("Invalid order status.", 400);
    }
  }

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
