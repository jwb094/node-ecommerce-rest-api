import type { Request, Response, NextFunction } from "express";
import type { Order } from "../types/order.types.js";
import { AppError } from "../utils/AppError.js";

const ORDER_STATUSES = new Set<string>([
  "pending",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
] satisfies Order["status"][]);

export function updateOrderValidator(
  req: Request,
  _res: Response,
  next: NextFunction,
) {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    throw new AppError("Request body must be an object.", 400);
  }

  const status: unknown = req.body.status;
  if (typeof status !== "string" || status.trim() === "") {
    throw new AppError("Order status is required.", 400);
  }

  if (!ORDER_STATUSES.has(status.trim())) {
    throw new AppError("Invalid order status.", 400);
  }

  return next();
}
