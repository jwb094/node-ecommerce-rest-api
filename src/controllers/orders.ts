import type { NextFunction, Request, Response } from "express";
import { checkoutCart } from "../services/order.js";
import { AppError } from "../utils/AppError.js";

export async function checkout(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }
    const shippingAddress = req.body.shippingAddress;
    const order = await checkoutCart(req.user.id, shippingAddress);
    res.status(201).json({
      success: true,
      data: order,
      message: "Checkout successful",
    });
    // Your implementation
  } catch (error) {
    next(error);
  }
}
