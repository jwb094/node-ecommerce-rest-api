import type { Request, Response, NextFunction } from "express";

export function createProductValidator(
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
  // Reject missing required fields.
  const { category_id, name, description, sku, price, stock_quantity } =
    req.body;

  const numericCategoryId =
    typeof category_id === "string" ? Number(category_id.trim()) : NaN;

  if (
    typeof category_id !== "string" ||
    category_id.trim() === "" ||
    !Number.isSafeInteger(numericCategoryId) ||
    numericCategoryId <= 0
  ) {
    return res.status(400).json({
      success: false,
      message: "Category ID must be a positive integer string",
    });
  }

  // Validate required fields first, then check each optional field when supplied.
  if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "name must be a non-empty string",
    });
  }


  if (
    description !== null &&
    description !== undefined &&
    (typeof description !== "string" || description.trim() === "")
  ) {
    return res.status(400).json({
      success: false,
      message: "Description must be a non-empty string",
    });
  }

  if ( typeof sku !== "string" || sku.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "SKU must be a non-empty string",
    });
  }

  if (
    typeof price !== "string" ||
    !/^\d+(\.\d{1,2})?$/.test(price.trim()) ||
    Number(price) <= 0
  ) {
    return res.status(400).json({
      success: false,
      message: "price must be a number with up to two decimal places",
    });
  }

    if (
    (typeof stock_quantity !== "number" ||
      !Number.isSafeInteger(stock_quantity) ||
      stock_quantity < 0)
  ) {
    return res.status(400).json({
      success: false,
      message: "Stock quantity should be a non-negative integer",
    });
  }

  return next();
}
