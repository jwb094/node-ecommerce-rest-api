import type { Request, Response, NextFunction } from "express";
import { PAYMENT_STATUSES } from "../types/order.types.js";
import { AppError } from "../utils/AppError.js";

/** updatePaymentStatusValidator implementation.
 * @param req - Function input.
 * @param _res - Function input.
 * @param next - Function input.
 */
export function updatePaymentStatusValidator(
  req: Request,
  _res: Response,
  next: NextFunction,
) {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    throw new AppError("Request body must be an object.", 400);
  }

  const paymentStatus: unknown = req.body.payment_status;
  
  if (typeof paymentStatus !== "string" || paymentStatus.trim() === "") {
    throw new AppError("Payment status is required.", 400);
  }

  if (!PAYMENT_STATUSES.has(paymentStatus)) {
    throw new AppError("Invalid payment status.", 400);
  }

  return next();
}
