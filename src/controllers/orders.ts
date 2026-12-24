import type { NextFunction, Request, Response } from "express";
import {
  checkoutCart,
  getOrderByIdForUser,
  getOrderHistory,
  getOrderItemsForUser,
} from "../services/order.js";
import { AppError } from "../utils/AppError.js";

export async function fetchOrder(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }
    const orderId = String(req.params.id);
    const userId = req.user.id;
    const userRole = req.user.role;
    const order = await getOrderByIdForUser(orderId, userId, userRole);
    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    next(error);
  }
}

export async function fetchOrderItems(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<Response | void> {
  try {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }
    const orderId = String(req.params.id);
    const userId = req.user.id;
    const userRole = req.user.role;

    const items = await getOrderItemsForUser(orderId, userId, userRole);

    res.status(200).json({
      success: true,
      data: items,
    });
  } catch (error) {
    next(error);
  }
}

export async function fetchOrderHistory(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    if (!req.user) {
      throw new AppError("Authentication is required", 401);
    }

    const userId = req.user.id;
    const orders = await getOrderHistory(userId);

    res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (error) {
    next(error);
  }
}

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
