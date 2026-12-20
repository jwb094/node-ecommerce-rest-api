import type { NextFunction, Request, Response } from "express";
import { fetchActiveCartByUserId } from "../services/shoppingCart.js";
import { AppError } from "../utils/AppError.js";

export async function getActiveCart(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  try {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }

    const cart = await fetchActiveCartByUserId(req.user.id);
    return res.status(200).json({
      success: true,
      data: cart,
    });
  } catch (error) {
    return next(error);
  }
}