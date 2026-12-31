import type { Request, Response, NextFunction } from "express";

/** updateProductValidator implementation.
 * @param req - Function input.
 * @param res - Function input.
 * @param next - Function input.
 */
export function updateProductValidator(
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

  // Validate required fields, allowing description to be null.
  if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "name must be a non-empty string",
    });
  }

  if (
    description === undefined ||
    (description !== null &&
      (typeof description !== "string" || description.trim() === ""))
  ) {
    return res.status(400).json({
      success: false,
      message: "Description must be a non-empty string or null",
    });
  }

  if (typeof sku !== "string" || sku.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "SKU must be a non-empty string",
    });
  }

  if (typeof price !== "string") {
    return res.status(400).json({
      success: false,
      message: "Price must be a positive number with up to two decimal places",
    });
  }

  const normalizedPrice = price.trim();
  const numericPrice = Number(normalizedPrice);

  if (
    !/^\d+(\.\d{1,2})?$/.test(normalizedPrice) ||
    !Number.isFinite(numericPrice) ||
    numericPrice <= 0 ||
    numericPrice >= 100000000
  ) {
    return res.status(400).json({
      success: false,
      message: "Price must be a positive number with up to two decimal places",
    });
  }

  if (
    typeof stock_quantity !== "number" ||
    !Number.isSafeInteger(stock_quantity) ||
    stock_quantity < 0 ||
    stock_quantity > 2147483647
  ) {
    return res.status(400).json({
      success: false,
      message: "Stock quantity should be a non-negative integer",
    });
  }

  return next();
}
