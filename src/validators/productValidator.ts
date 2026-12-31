import type { Request, Response, NextFunction } from "express";

/** validateProductId implementation.
 * @param req - Function input.
 * @param res - Function input.
 * @param next - Function input.
 */
export function validateProductId(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const id = req.params.id;

  if (typeof id !== "string" || id.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Product ID is required",
    });
  }

  // Only allow digits.
  if (!/^\d+$/.test(id)) {
    return res.status(400).json({
      success: false,
      message: "Product ID must contain digits only",
    });
  }

  const productId = Number(id);

  // Ensure the ID is a positive safe integer.
  if (!Number.isSafeInteger(productId) || productId <= 0) {
    return res.status(400).json({
      success: false,
      message: "Product ID must be a positive integer",
    });
  }

  return next();
}
