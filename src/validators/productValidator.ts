import type { Request, Response, NextFunction } from "express";

export function validateProductId(
  req: Request,
  res: Response,
  next: NextFunction,
) {

  if (typeof req.params.id !== "string" || req.params.id.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Product ID is required",
    });
  }

  // Your validation here
  const productId = Number(req.params.id);

  if (
    !Number.isSafeInteger(productId) ||
    productId <= 0
  ) {
    return res.status(400).json({
      success: false,
      message: "product id should be a non-negative integer",
    });
  }

  return next();
}
