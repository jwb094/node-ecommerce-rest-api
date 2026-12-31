import type { Request, Response, NextFunction } from "express";

/** updateProductQuantityValidator implementation.
 * @param req - Function input.
 * @param res - Function input.
 * @param next - Function input.
 */
export function updateProductQuantityValidator(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  // Reject malformed bodies before reading any products fields.
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({
      success: false,
      message: "Request body must be a valid object",
    });
  }

   if (
    !("quantity" in req.body) ||
    typeof req.body.quantity !== "number" ||
    !Number.isSafeInteger(req.body.quantity) ||
    req.body.quantity <= 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Quantity must be a positive integer",
    });
  }

  return next();
}
