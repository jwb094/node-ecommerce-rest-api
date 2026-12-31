import type { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/AppError.js";

/** addToCartValidator implementation.
 * @param req - Function input.
 * @param _res - Function input.
 * @param next - Function input.
 */
export function addToCartValidator(
  req: Request,
  _res: Response,
  next: NextFunction,
) {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    throw new AppError("Request body must be an object.", 400);
  }

  if (
    (typeof req.body.productId !== "string" &&
      typeof req.body.productId !== "number") ||
    (typeof req.body.productId === "string" && req.body.productId.trim() === "")
  ) {
    throw new AppError("Product ID is required", 400);
  }

  const productIdValue =
    typeof req.body.productId === "string"
      ? req.body.productId.trim()
      : String(req.body.productId);

  if (!/^\d+$/.test(productIdValue)) {
    throw new AppError("Product ID must contain digits only", 400);
  }

  const productId = BigInt(productIdValue);

  if (productId <= 0n) {
    throw new AppError("Product ID must be a positive integer", 400);
  }

  req.body.productId = productIdValue;

  if (
    typeof req.body.quantity !== "number" ||
    !Number.isSafeInteger(req.body.quantity) ||
    req.body.quantity < 1 ||
    req.body.quantity > 2147483647
  ) {
    throw new AppError("Quantity must be a valid positive integer.", 400);
  }

  return next();
}
